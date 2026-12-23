import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
} from "lucide-react"

import PageWrapper from "@/components/site/PageWrapper"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import {
  type BlogBodyNode,
  getBlogPostBySlug,
  getBlogSlugs,
} from "@/lib/blog"

function renderLinkedText(text: string) {
  const parts: Array<{ type: "text" | "link"; value: string; href?: string }> = []
  const linkRegex = /\{\{link:([^|]+)\|([^}]+)\}\}/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = linkRegex.exec(text)) !== null) {
    const [token, href, label] = match
    if (match.index > lastIndex) {
      parts.push({ type: "text", value: text.slice(lastIndex, match.index) })
    }
    parts.push({ type: "link", value: label, href })
    lastIndex = match.index + token.length
  }

  if (lastIndex < text.length) {
    parts.push({ type: "text", value: text.slice(lastIndex) })
  }

  return parts.map((part, index) =>
    part.type === "link" && part.href ? (
      <Link
        key={`${part.href}-${index}`}
        href={part.href}
        className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
      >
        {part.value}
      </Link>
    ) : (
      <span key={index}>{part.value}</span>
    ),
  )
}

function renderBodyNode(node: BlogBodyNode) {
  if (node.type === "paragraph") {
    return <p className="text-[17px] leading-[1.75] text-md-on-surface-variant">{renderLinkedText(node.text)}</p>
  }
  if (node.type === "statGrid") {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {node.items.map((item) => (
          <div key={`${item.value}-${item.label}`} className="rounded-xl border border-md-outline/20 bg-md-surface-variant/15 p-5 text-center">
            <p className="font-display text-2xl text-md-on-background">{item.value}</p>
            <p className="mono mt-1 text-md-on-surface-variant">{item.label}</p>
            {item.sublabel && <p className="mt-1 text-xs text-md-on-surface-variant">{item.sublabel}</p>}
          </div>
        ))}
      </div>
    )
  }
  if (node.type === "list") {
    const Tag = node.ordered ? "ol" : "ul"
    return (
      <Tag className={`ml-5 ${node.ordered ? "list-decimal" : "list-disc"} space-y-2 text-[17px] leading-[1.7] text-md-on-surface-variant marker:text-md-on-background`}>
        {node.items.map((item) => <li key={item}>{renderLinkedText(item)}</li>)}
      </Tag>
    )
  }
  if (node.type === "quote") {
    return (
      <blockquote className="border-l-2 border-accent py-1 pl-5">
        <p className="font-display text-xl italic leading-relaxed text-md-on-background">{renderLinkedText(node.text)}</p>
        {node.attribution && (
          <footer className="mt-3 text-sm text-md-on-surface-variant">
            <span>- </span>
            {node.attribution}
          </footer>
        )}
      </blockquote>
    )
  }
  if (node.type === "image") {
    return (
      <figure className="space-y-3">
        <div className="overflow-hidden rounded-[14px] border border-md-outline/20 bg-md-surface-variant/20">
          <img src={node.src} alt={node.alt} className="w-full object-cover" loading="lazy" />
        </div>
        {node.caption && <figcaption className="text-center text-sm italic text-md-on-surface-variant">{node.caption}</figcaption>}
      </figure>
    )
  }
  return null
}

export async function generateStaticParams() {
  const slugs = await getBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: `${post.title} | Mahmoud AbuAwd`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `https://abuawd.com/blog/${post.slug}`,
      tags: post.tags,
    },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <PageWrapper>
      <article className="mb-12 sm:mb-14">
        <Link href="/blog" className="mono inline-flex items-center gap-2 text-md-on-surface-variant transition-colors hover:text-md-on-background">
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        <header className="mb-10 mt-10 border-b border-md-outline/20 pb-6">
          <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-md-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3 w-3" />
              {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </p>
          <h1 className="mb-5 mt-4 font-display text-4xl font-medium tracking-tight text-md-on-background lg:text-5xl">{post.title}</h1>
          <p className="text-[17px] leading-relaxed text-md-on-surface-variant">{post.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-md border border-md-outline/20 bg-md-surface-variant/10 px-2.5 py-1 text-xs text-md-on-surface-variant">
                {tag}
              </span>
            ))}
          </div>
        </header>

        <section className="mb-12 rounded-2xl border border-md-outline/20 bg-md-surface-variant/15 p-6">
          <p className="mono text-md-on-surface-variant">Headline stat</p>
          <p className="mt-3 font-display text-5xl leading-none text-md-on-background">{post.heroStat.value}</p>
          <p className="mt-2 font-medium text-md-on-background">{post.heroStat.label}</p>
          <p className="mt-1 text-sm text-md-on-surface-variant">{post.heroStat.sublabel}</p>
        </section>

        <div className="space-y-12">
          {post.sections.map((section) => (
            <section key={section.slug} className="space-y-5">
              <GridSectionHeader title={section.title} className="!mb-2" />
              <div className="space-y-5">
                {section.body.map((node, index) => (
                  <div key={`${section.slug}-${index}`}>{renderBodyNode(node)}</div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-14">
          <GridSectionHeader title="Key Takeaways" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {post.keyTakeaways.map((takeaway) => (
              <li key={takeaway} className="flex items-start gap-2.5 text-[15px] text-md-on-surface-variant">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{renderLinkedText(takeaway)}</span>
              </li>
            ))}
          </ul>
        </aside>

        {post.cta && (
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-md-outline/20 p-6 sm:flex-row">
            <p className="text-[15px] text-md-on-surface-variant">
              Ready to go further? Explore the tools and checklists I trust in production.
            </p>
            <Link href={post.cta.href} className="btn-primary inline-flex shrink-0 items-center gap-1.5 px-5 py-2 text-sm">
              {post.cta.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </article>
    </PageWrapper>
  )
}
