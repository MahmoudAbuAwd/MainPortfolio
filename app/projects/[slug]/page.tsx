import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import PageWrapper from "@/components/site/PageWrapper"
import TechBadge from "@/components/site/TechBadge"
import { PROJECTS, projectSlug } from "@/lib/site-content"

type Params = { params: Promise<{ slug: string }> }

const findProject = (slug: string) => {
  const id = Number(String(slug).split("-")[0])
  return PROJECTS.find((p) => projectSlug(p) === slug) ?? PROJECTS.find((p) => p.id === id)
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: projectSlug(p) }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = findProject(slug)
  if (!project) return { title: "Project not found", robots: { index: false } }
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `https://abuawd.com/projects/${projectSlug(project)}` },
  }
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params
  const project = findProject(slug)
  if (!project) notFound()

  return (
    <PageWrapper>
      <article className="mb-12 sm:mb-14" aria-labelledby="project-title">
        <Link href="/projects" className="mono inline-flex items-center gap-2 text-md-on-surface-variant transition-colors hover:text-md-on-background">
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        <header className="mb-10 mt-10 border-b border-md-outline/20 pb-6">
          <h1 id="project-title" className="mb-6 font-display text-4xl font-medium tracking-tight text-md-on-background lg:text-6xl">
            {project.title}
          </h1>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
            {project.tags.map((tag) => (
              <TechBadge key={tag} name={tag} />
            ))}
          </div>
        </header>

        <div className="mb-12 grid gap-12 sm:mb-14">
          <div>
            <p className="mono mb-4 pt-1 text-md-on-surface-variant">Overview</p>
            <div className="prose prose-lg max-w-3xl dark:prose-invert prose-headings:font-display prose-headings:font-medium prose-a:text-accent hover:prose-a:text-accent/80">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.body}</ReactMarkdown>
            </div>
          </div>

          <aside>
            <div className="rounded-2xl border border-md-outline/10 bg-md-surface/50 p-6">
              <h2 className="mb-4 font-display text-lg font-medium text-md-on-background">At a Glance</h2>
              <dl className="space-y-4 text-[15px]">
                <div>
                  <dt className="mb-1 text-md-on-surface-variant">Summary</dt>
                  <dd className="font-medium text-md-on-background">{project.description}</dd>
                </div>
                {project.demo && (
                  <div>
                    <dt className="mb-1 text-md-on-surface-variant">Live Demo</dt>
                    <dd className="font-medium text-md-on-background">
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-accent">
                        View Project
                      </a>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="mb-1 text-md-on-surface-variant">Source</dt>
                  <dd className="font-medium text-md-on-background">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-accent">
                      View Code on GitHub
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </article>
    </PageWrapper>
  )
}
