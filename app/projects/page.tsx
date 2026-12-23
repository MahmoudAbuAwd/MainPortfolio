import type { Metadata } from "next"

import PageWrapper from "@/components/site/PageWrapper"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import ProjectsList from "@/components/site/ProjectsList"

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected AI and machine learning projects by Mahmoud AbuAwd: MedGANs, PhishGuard, Price Pilot and more.",
  alternates: { canonical: "https://abuawd.com/projects" },
}

export default function ProjectsPage() {
  return (
    <PageWrapper>
      <section className="mb-12 pt-2 sm:mb-14 sm:pt-4" aria-labelledby="projects-heading">
        <GridSectionHeader title="Projects" />
        <p className="mb-8 text-[15px] leading-relaxed text-md-on-surface-variant sm:text-base">
          Projects I&rsquo;ve built along the way, across generative AI, NLP, AI agents and security.
        </p>
        <ProjectsList />
      </section>
    </PageWrapper>
  )
}
