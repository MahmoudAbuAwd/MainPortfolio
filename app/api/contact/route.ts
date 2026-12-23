import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

import { PROFILE } from "@/lib/profile"

/*
 * Contact form → email, sent through Gmail SMTP.
 *
 * Environment variables (set them locally in .env.local and on the hosting provider):
 *   GMAIL_USER          the Gmail account that sends the messages
 *   GMAIL_APP_PASSWORD  a 16-character Google App Password for that account (not the normal password)
 *   CONTACT_TO_EMAIL    optional; where messages are delivered. Defaults to the public
 *                       email in lib/profile.ts, so it doesn't need to be set on the host
 *                       (Netlify's secret scanner rejects builds when a setting's value
 *                       also appears on the site, as this public address does).
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Rate limits (in memory, per server instance):
//  - per visitor: 3 messages per 10 minutes and 10 per day, so one visitor can
//    never use up the shared budget below
//  - global: 100 messages per hour as a last-resort backstop that keeps the
//    Gmail account well inside its sending limits
const SHORT = { windowMs: 10 * 60 * 1000, max: 3 }
const DAY = { windowMs: 24 * 60 * 60 * 1000, max: 10 }
const GLOBAL = { windowMs: 60 * 60 * 1000, max: 100 }
const hits = new Map<string, number[]>()
let globalHits: number[] = []

function rateLimited(ip: string) {
  const now = Date.now()

  // Drop expired visitors so the map can't grow without bound.
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= DAY.windowMs)) hits.delete(key)
  }

  const day = (hits.get(ip) ?? []).filter((t) => now - t < DAY.windowMs)
  const short = day.filter((t) => now - t < SHORT.windowMs)
  hits.set(ip, day)
  if (short.length >= SHORT.max || day.length >= DAY.max) return true

  globalHits = globalHits.filter((t) => now - t < GLOBAL.windowMs)
  if (globalHits.length >= GLOBAL.max) return true

  day.push(now)
  globalHits.push(now)
  return false
}

/*
 * The visitor's address, read only from the header the host itself sets.
 * The site runs on Netlify, which sets x-nf-client-connection-ip and
 * overwrites any value a visitor sends. Other headers (X-Forwarded-For,
 * X-Real-IP, ...) are ignored because visitors can forge them. On another
 * host, set TRUSTED_IP_HEADER to that host's header name.
 */
const TRUSTED_IP_HEADER = (process.env.TRUSTED_IP_HEADER || "x-nf-client-connection-ip").toLowerCase()

function clientIp(req: NextRequest) {
  return req.headers.get(TRUSTED_IP_HEADER)?.split(",")[0]?.trim() || "unknown"
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

export async function POST(req: NextRequest) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env
  const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || PROFILE.email
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set")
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

  if (rateLimited(clientIp(req))) {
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
