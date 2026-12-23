"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"

import TechBadge from "./TechBadge"
import { PROJECTS, projectSlug } from "@/lib/site-content"

/** Two-column project list from the original design (no preview images). */
const ProjectsList = () => (
  <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
    {PROJECTS.map((project, i) => (
      <motion.article
        key={project.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 + i * 0.08 }}
      >
        <div className="group flex h-full w-full flex-col">
          <div className="flex flex-1 flex-col">
            <span className="mono mb-2 text-md-on-surface-variant">{String(project.id).padStart(2, "0")}</span>
            <h3 className="mb-2 text-xl font-bold text-md-on-background">
              <Link href={`/projects/${projectSlug(project)}`} className="link-underline">
                {project.title}
              </Link>
            </h3>
            <p className="mb-4 text-[15px] leading-relaxed text-md-on-surface-variant">{project.description}</p>
            <div className="mb-2 mt-auto flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <TechBadge key={tag} name={tag} />
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <Link
              href={`/projects/${projectSlug(project)}`}
              className="inline-flex items-center gap-1 text-[15px] font-medium text-md-on-background underline decoration-md-outline/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Read more <ArrowUpRight size={14} />
            </Link>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[15px] font-medium text-md-on-surface-variant transition-colors hover:text-md-on-background"
            >
              <Github size={16} /> Source Code
            </a>
          </div>
        </div>
      </motion.article>
    ))}
  </div>
)

export default ProjectsList
