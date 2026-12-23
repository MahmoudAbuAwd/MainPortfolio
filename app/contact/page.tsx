"use client"

import { Mail, Phone, MapPin, ArrowUpRight, Github, Linkedin, Download } from "lucide-react"
import Link from "next/link"

import PageWrapper from "@/components/site/PageWrapper"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import { ContactForm } from "@/components/contact-form"

const contactRows = [
  { icon: Mail, key: "Email", value: "mahmoodabuawad08@gmail.com", href: "mailto:mahmoodabuawad08@gmail.com" },
  { icon: Phone, key: "Phone", value: "+962 79 103 4222", href: "tel:+962791034222" },
  { icon: MapPin, key: "Location", value: "Amman, Jordan", href: null },
]

const quickLinks = [
  { icon: Github, label: "GitHub", sub: "Projects and contributions", href: "https://github.com/MahmoudAbuAwd" },
  { icon: Linkedin, label: "LinkedIn", sub: "Connect professionally", href: "https://www.linkedin.com/in/mahmoud-abuawd-247290225/" },
]

function handleDownloadResume() {
  const link = document.createElement("a")
  link.href = "/Resume.pdf"
  link.download = "Resume.pdf"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export default function ContactPage() {
  return (
    <PageWrapper>
      <section className="mb-12 pt-2 sm:mb-14 sm:pt-4">
        <GridSectionHeader title="Get in touch" />
        <p className="text-[15px] leading-relaxed text-md-on-surface-variant sm:text-base">
          Have a project in mind or want to collaborate? I&rsquo;d love to hear from you.
        </p>

        <dl className="mt-8 divide-y divide-md-outline/20 border-y border-md-outline/20">
          {contactRows.map((row) => (
            <div key={row.key} className="flex items-center gap-4 py-3.5 text-[15px]">
              <row.icon className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              <dt className="mono w-20 shrink-0 text-md-on-surface-variant">{row.key}</dt>
              <dd className="min-w-0 break-all font-medium text-md-on-background">
                {row.href ? (
                  <a href={row.href} className="link-underline">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {quickLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-md-outline/30 bg-md-surface-variant/20 px-3.5 py-1.5 text-sm font-medium text-md-on-surface-variant shadow-xs transition-all hover:bg-md-surface-variant/50 hover:text-md-on-background"
            >
              <l.icon size={16} strokeWidth={1.8} /> {l.label}
            </a>
          ))}
          <button
            onClick={handleDownloadResume}
            className="inline-flex items-center gap-2 rounded-lg border border-md-outline/30 bg-md-surface-variant/20 px-3.5 py-1.5 text-sm font-medium text-md-on-surface-variant shadow-xs transition-all hover:bg-md-surface-variant/50 hover:text-md-on-background"
          >
            <Download size={16} strokeWidth={1.8} /> Résumé
          </button>
        </div>
      </section>

      <section className="mb-12 sm:mb-14">
        <GridSectionHeader title="Send a message" />
        <ContactForm />
      </section>

      <section className="text-center">
        <GridSectionHeader title="Looking for my work?" className="!mb-0" />
        <div className="flex flex-col items-center pb-2 pt-6">
          <p className="mb-4 max-w-md text-sm text-md-on-surface-variant sm:text-base">
            Check out my projects to see what I&rsquo;ve been building.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-md-primary px-6 py-2.5 text-sm font-medium text-md-on-primary shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90"
          >
            View projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageWrapper>
  )
}
