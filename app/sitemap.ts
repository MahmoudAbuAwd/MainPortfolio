import type { MetadataRoute } from 'next'

import { getAllBlogPosts } from '@/lib/blog'
import { PROJECTS, projectSlug } from '@/lib/site-content'

const FALLBACK_SITE_URL = 'https://abuawd.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/experience`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/setup`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ...PROJECTS.map((p) => ({
      url: `${baseUrl}/projects/${projectSlug(p)}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  const blogPosts = await getAllBlogPosts().catch(() => [])

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const publishedDate = post.publishedAt ? new Date(post.publishedAt) : now
    const lastModified = Number.isNaN(publishedDate.valueOf()) ? now : publishedDate

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    }
  })

  return [...staticRoutes, ...blogRoutes]
}
