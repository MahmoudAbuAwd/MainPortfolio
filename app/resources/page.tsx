import Link from "next/link"
import { Metadata } from "next"
import { BookOpen, FileText, Link2, ArrowUpRight, Mail } from "lucide-react"

import PageWrapper from "@/components/site/PageWrapper"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import { resources } from "@/content/resources"
import type { Resource } from "@/content/types"

export const metadata: Metadata = {
  title: "AI Resources Library | Mahmoud AbuAwd",
  description: "A collection of useful resources, PDFs, and links curated by Mahmoud AbuAwd",
  keywords: [
    "AI resources",
    "MLOps playbooks",
    "LLM orchestration guides",
    "Prompt engineering resources",
    "Mahmoud AbuAwd resources",
  ],
  openGraph: {
    title: "AI Resources Library | Mahmoud AbuAwd",
    description:
      "Curated PDFs, frameworks, and external links covering LLM orchestration, MLOps, and prompt engineering.",
    url: "https://abuawd.com/resources",
    type: "website",
  },
  alternates: {
    canonical: "https://abuawd.com/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Resources Library | Mahmoud AbuAwd",
    description:
      "Curated PDFs, frameworks, and external links covering LLM orchestration, MLOps, and prompt engineering.",
  },
}


export default function ResourcesPage() {
  const resourcesByCategory = resources.reduce((acc, resource) => {
    if (!acc[resource.category]) {
      acc[resource.category] = []
    }
    acc[resource.category].push(resource)
    return acc
  }, {} as Record<string, Resource[]>)

  const hasResources = Object.keys(resourcesByCategory).length > 0

  const slugify = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")

  const categorizedResources = Object.entries(resourcesByCategory).map(([category, categoryResources]) => ({
    category,
    id: slugify(category),
    resources: categoryResources,
  }))

  const resourcesStructuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AI Engineering Resources by Mahmoud AbuAwd",
    description:
      "Curated PDFs, frameworks, and external links covering LLM orchestration, MLOps, and prompt engineering.",
    url: "https://abuawd.com/resources",
    mainEntity: {
      "@type": "ItemList",
      name: "Featured AI resources",
      itemListElement: resources.map((resource, index) => ({
        "@type": resource.type === 'pdf' ? 'DigitalDocument' : 'WebPage',
        name: resource.title,
        description: resource.description,
        url: resource.url,
        position: index + 1,
        isAccessibleForFree: true,
      })),
    },
  }

  return (
    <PageWrapper>
      <script
        suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resourcesStructuredData) }}
      />
      <section className="mb-10 pt-2 sm:pt-4">
        <GridSectionHeader title="Resources" />
        <p className="text-[15px] leading-relaxed text-md-on-surface-variant sm:text-base">
          A living library of PDFs, guides, and must-read links to accelerate your AI and engineering journey.
        </p>
        {hasResources && (
          <nav aria-label="Resource categories" className="mt-6 flex flex-wrap gap-2">
            {categorizedResources.map(({ category, id, resources }) => (
              <Link
                key={id}
                href={`#${id}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-md-outline/20 bg-md-surface-variant/10 px-2.5 py-1 text-xs text-md-on-surface-variant transition-colors hover:border-md-outline/40 hover:bg-md-surface-variant/30"
              >
                {category}
                <span className="opacity-60" aria-label={`${resources.length} resources`}>
                  {resources.length}
                </span>
              </Link>
            ))}
          </nav>
        )}
      </section>

      {hasResources ? (
        categorizedResources.map(({ category, id, resources: categoryResources }) => (
          <section key={category} id={id} className="mb-12 scroll-mt-24 sm:mb-14">
            <GridSectionHeader
              title={category}
              rightContent={
                <span className="mono text-md-on-surface-variant">
                  {categoryResources.length} item{categoryResources.length > 1 ? "s" : ""}
                </span>
              }
            />
            <ul className="flex flex-col">
              {categoryResources.map((resource) => (
                <li key={resource.title} className="border-b border-md-outline/20 last:border-b-0">
                  <a href={resource.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-md-outline/20 bg-md-surface-variant/20 text-accent">
                      {resource.type === "pdf" ? <FileText className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-md-on-background group-hover:text-accent">{resource.title}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-md-on-surface-variant">{resource.description}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-md-on-surface-variant transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <div className="rounded-2xl border border-dashed border-md-outline/40 px-8 py-16 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-md-on-surface-variant" />
          <h3 className="mt-4 text-base font-bold text-md-on-background">No resources added yet</h3>
        </div>
      )}

      <section className="text-center">
        <GridSectionHeader title="Have a resource to recommend?" className="!mb-0" />
        <div className="flex flex-col items-center pb-2 pt-6">
          <p className="mb-4 max-w-md text-sm text-md-on-surface-variant sm:text-base">
            Share the guides, courses, and demos that helped you most.
          </p>
          <a
            href="mailto:mahmoodabuawad08@gmail.com?subject=Resource%20suggestion"
            className="inline-flex items-center gap-2 rounded-full bg-md-primary px-6 py-2.5 text-sm font-medium text-md-on-primary shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> Suggest a resource
          </a>
        </div>
      </section>
    </PageWrapper>
  )
}
