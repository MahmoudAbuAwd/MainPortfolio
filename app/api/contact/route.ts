import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

/*
 * Contact form → email, sent through Gmail SMTP.
 *
 * Environment variables (set them locally in .env.local and on the hosting provider):
 *   GMAIL_USER          the Gmail account that sends, e.g. mahmoud3wwd@gmail.com
 *   GMAIL_APP_PASSWORD  a 16-character Google App Password for that account (not the normal password)
 *   CONTACT_TO_EMAIL    where messages are delivered, e.g. mahmoodabuawad08@gmail.com
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Basic per-IP rate limit: 5 messages per 10 minutes (per server instance).
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

export async function POST(req: NextRequest) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO_EMAIL } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !CONTACT_TO_EMAIL) {
    console.error("Contact form: GMAIL_USER, GMAIL_APP_PASSWORD or CONTACT_TO_EMAIL is not set")
    return NextResponse.json({ error: "Email service is not configured." }, { status: 503 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true })
  }

  const field = (k: keyof typeof LIMITS) => (typeof body[k] === "string" ? (body[k] as string).trim() : "")
  const name = field("name")
  const email = field("email")
  const subject = field("subject")
  const message = field("message")

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Please fill in every field." }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return NextResponse.json({ error: "Your message is too long." }, { status: 400 })
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 })
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s+/g, "") },
  })

  // Header fields must not carry line breaks.
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ")

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${GMAIL_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: `"${oneLine(name).replace(/"/g, "")}" <${oneLine(email)}>`,
      subject: `[abuawd.com] ${oneLine(subject)}`,
      text: `New message from your portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
      html: `
        <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:600px;color:#1A1714">
          <h2 style="margin:0 0 16px;font-weight:600">New message from abuawd.com</h2>
          <p style="margin:4px 0"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:4px 0"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p style="margin:4px 0"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #DBD8CF;margin:16px 0" />
          <p style="white-space:pre-wrap;line-height:1.6;margin:0">${escapeHtml(message)}</p>
          <p style="color:#6F6A60;font-size:12px;margin-top:24px">Reply to this email to answer ${escapeHtml(name)} directly.</p>
        </div>`,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Contact form: sending failed", err)
    return NextResponse.json({ error: "Failed to send message. Please try again later." }, { status: 502 })
  }
}
