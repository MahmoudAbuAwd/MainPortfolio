import { Metadata } from "next"
import Link from "next/link"
import { Calendar, Clock, ArrowUpRight } from "lucide-react"

import PageWrapper from "@/components/site/PageWrapper"
import GridSectionHeader from "@/components/site/GridSectionHeader"
import { getAllBlogPosts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "AI Engineering Blog | Mahmoud AbuAwd",
  description:
    "Long-form essays on machine learning, deep learning systems, large language models, and prompt engineering from an AI engineer.",
  keywords: [
    "Machine learning production",
    "Deep learning systems",
    "Large language models",
    "Prompt engineering techniques",
    "AI engineering blog",
  ],
  openGraph: {
    title: "AI Engineering Blog | Mahmoud AbuAwd",
    description:
      "Long-form essays on machine learning, deep learning systems, large language models, and prompt engineering from an AI engineer.",
    url: "https://abuawd.com/blog",
    type: "article",
  },
  alternates: {
    canonical: "https://abuawd.com/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineering Blog | Mahmoud AbuAwd",
    description:
      "Long-form essays on machine learning, deep learning systems, large language models, and prompt engineering from an AI engineer.",
  },
}

export default async function BlogPage() {
  const posts = await getAllBlogPosts()

  const blogStructuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Mahmoud AbuAwd Blog",
    description:
      "Long-form essays on machine learning, deep learning systems, large language models, and prompt engineering from an AI engineer.",
    url: "https://abuawd.com/blog",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url: `https://abuawd.com/blog/${post.slug}`,
      datePublished: post.publishedAt,
      keywords: post.tags.join(", "),
    })),
  }

  return (
    <PageWrapper>
      <script
        suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogStructuredData) }}
      />
      <section className="mb-12 pt-2 sm:mb-14 sm:pt-4">
        <GridSectionHeader title="Blog" />
        <p className="mb-8 text-[15px] leading-relaxed text-md-on-surface-variant sm:text-base">
          Notes from an AI engineer: deep dives into production ML systems, generative AI, and the craft of building
          intelligent products.
        </p>

        <ul className="flex flex-col">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-md-outline/20 py-6 first:pt-0 last:border-b-0">
              <article className="group">
                <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-md-on-surface-variant">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </p>
                <h2 className="mt-2 font-display text-2xl text-md-on-background">
                  <Link href={`/blog/${post.slug}`} className="link-underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-md-on-surface-variant">{post.excerpt}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-md-outline/20 bg-md-surface-variant/10 px-2.5 py-1 text-xs text-md-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-md-on-background underline decoration-md-outline/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    Read article <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </PageWrapper>
  )
}
