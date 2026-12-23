import { getAllBlogPosts } from "@/lib/blog"
import { PROFILE } from "@/lib/profile"
import { PROJECTS, SITE_URL, projectSlug } from "@/lib/site-content"

/*
 * /llms.txt (https://llmstxt.org): a Markdown guide to this site for AI assistants.
 * Generated from lib/profile.ts (the résumé), lib/site-content.ts and the blog posts,
 * so it updates automatically whenever those change and the site is rebuilt.
 */
export const dynamic = "force-static"

export async function GET() {
  const p = PROFILE
  const posts = await getAllBlogPosts().catch(() => [])

  const lines: string[] = [
    `# ${p.name}`,
    "",
    `> ${p.title} based in ${p.location}. ${p.summary}`,
    "",
    "## Current roles",
    "",
    ...p.experience
      .filter((e) => /present/i.test(e.period))
      .map((e) => `- ${e.role}, ${e.org} (${e.period})`),
    "",
    "## Experience",
    "",
    ...p.experience.flatMap((e) => [`### ${e.role}, ${e.org} (${e.period})`, "", ...e.points.map((pt) => `- ${pt}`), ""]),
    "### Earlier experience",
    "",
    ...p.earlierExperience.map((e) => `- ${e.role}, ${e.org} (${e.period}): ${e.note}`),
    "",
    "## Education",
    "",
    `- ${p.education.degree}, ${p.education.school} (${p.education.period}), GPA ${p.education.gpa}, ${p.education.place}`,
    "",
    "## Skills",
    "",
    ...p.skills.map((s) => `- **${s.area}:** ${s.items}`),
    "",
    "## Key projects",
    "",
    ...p.keyProjects.map((k) => `- [${k.name}](${k.url}): ${k.text}`),
    "",
    "## Projects on this site",
    "",
    ...PROJECTS.map((pr) => `- [${pr.title}](${SITE_URL}/projects/${projectSlug(pr)}): ${pr.description}`),
    "",
    "## Certifications",
    "",
    ...p.certifications.map((c) => `- ${c}`),
    "",
    "## Research, awards and volunteering",
    "",
    ...p.research.map((r) => `- Research paper: ${r}`),
    ...p.awards.map((a) => `- Award: ${a}`),
    ...p.volunteering.map((v) => `- Volunteering: ${v}`),
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): introduction, core tech stack and GitHub activity`,
    `- [Projects](${SITE_URL}/projects): AI and machine learning projects`,
    `- [Resume](${SITE_URL}/experience): experience, highlights and certifications`,
    `- [Résumé PDF](${p.links.resume}): downloadable résumé`,
    `- [Blog](${SITE_URL}/blog): articles on ML systems, LLMs and deep learning`,
    `- [Resources](${SITE_URL}/resources): curated AI learning resources`,
    `- [Setup](${SITE_URL}/setup): tools and libraries`,
    `- [Contact](${SITE_URL}/contact): contact form and details`,
    "",
    ...(posts.length
      ? ["## Blog posts", "", ...posts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt}`), ""]
      : []),
    "## Contact",
    "",
    `- Email: ${p.email}`,
    `- LinkedIn: ${p.links.linkedin}`,
    `- GitHub: ${p.links.github}`,
    `- Website: ${p.links.portfolio}`,
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
