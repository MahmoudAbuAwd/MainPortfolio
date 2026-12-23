import Hero from "@/components/site/Hero"
import PageWrapper from "@/components/site/PageWrapper"
import TechBadge from "@/components/site/TechBadge"
import GridDivider from "@/components/site/GridDivider"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import GitHubActivity from "@/components/site/GitHubActivity"
import ScrolledTooFar from "@/components/site/ScrolledTooFar"
import { CORE_STACK } from "@/lib/site-content"

export default function Home() {
  return (
    <PageWrapper>
      <GridDivider className="!mb-6 !mt-0 sm:!mb-8" />
      <Hero />

      <section className="mb-12 sm:mb-14">
        <div className="flex flex-col">
          <GridSectionHeader title="Core Tech Stack" />
          <div className="flex flex-wrap gap-x-4 gap-y-3">
            {CORE_STACK.map((tech) => (
              <TechBadge key={tech} name={tech} className="px-4 py-2 !text-sm" />
            ))}
          </div>
        </div>
      </section>

      <GitHubActivity />

      <ScrolledTooFar />
    </PageWrapper>
  )
}
