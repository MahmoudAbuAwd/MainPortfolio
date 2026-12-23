import type { Metadata } from "next"
import { Download, ExternalLink } from "lucide-react"

import PageWrapper from "@/components/site/PageWrapper"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import { CERTIFICATIONS, EXPERIENCE, HIGHLIGHTS } from "@/lib/site-content"

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience and certifications of Mahmoud AbuAwd, AI / ML Engineer in Amman, Jordan.",
  alternates: { canonical: "https://abuawd.com/experience" },
}

export default function ResumePage() {
  return (
    <PageWrapper>
      <section className="mb-12 pt-2 sm:mb-14 sm:pt-4">
        <GridSectionHeader
          title="Experience"
          rightContent={
            <a href="/Resume.pdf" download className="btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-sm">
              <Download size={14} /> Résumé PDF
            </a>
          }
        />
        <ol className="space-y-8">
          {EXPERIENCE.map((exp) => {
            const current = /present/i.test(exp.period)
            return (
              <li key={`${exp.company}-${exp.period}`} className="grid gap-1 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6">
                <div className="pt-1">
                  <p className="mono text-md-on-surface-variant">{exp.period}</p>
                  {current && (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-md-outline/30 px-2 py-0.5 text-[11px] font-medium text-md-on-background">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Current
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-md-on-background">
                    {exp.title}
                    <span className="font-normal text-md-on-surface-variant"> · {exp.company}</span>
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[15px] leading-relaxed text-md-on-surface-variant">
                        <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-md-on-surface-variant/60" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="mb-12 sm:mb-14">
        <GridSectionHeader title="Highlights" />
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {HIGHLIGHTS.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-[15px] text-md-on-surface-variant">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12 sm:mb-14">
        <GridSectionHeader
          title="Certifications"
          rightContent={<span className="mono text-md-on-surface-variant">{CERTIFICATIONS.length} total</span>}
        />
        <ul className="divide-y divide-md-outline/20 border-y border-md-outline/20">
          {CERTIFICATIONS.map((c) => (
            <li key={c.file}>
              <a
                href={`/Certification/${encodeURIComponent(c.file)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-3"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium text-md-on-background group-hover:text-accent">{c.label}</span>
                  <span className="block text-sm text-md-on-surface-variant">{c.issuer}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-sm text-md-on-surface-variant">
                  {c.date}
                  <ExternalLink size={13} className="opacity-60 transition-opacity group-hover:opacity-100" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageWrapper>
  )
}
