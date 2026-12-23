"use client"

import { motion, type Variants } from "framer-motion"
import { Bot, Cloud, Container, ExternalLink, Monitor, Terminal } from "lucide-react"

import CodeBlock from "./CodeBlock"
import GridSectionHeader from "./GridSectionHeader"
import TechBadge from "./TechBadge"
import { SKILL_GROUPS } from "@/lib/site-content"

/* Edit these to match your machine. */
const environment = [
  { label: "Operating System", value: "Windows 11", Icon: Monitor },
  { label: "Shell", value: "PowerShell & Git Bash", Icon: Terminal },
  { label: "AI Assistant", value: "Claude Code", href: "https://claude.com/claude-code", Icon: Bot },
  { label: "Containers", value: "Docker", href: "https://www.docker.com/", Icon: Container },
  { label: "Cloud", value: "AWS", href: "https://aws.amazon.com/", Icon: Cloud },
]

const pythonStack = `# Deep learning
torch            # PyTorch
tensorflow       # TensorFlow / Keras

# Classical ML & data
scikit-learn
pandas
numpy
jupyter

# LLM apps, RAG & agents
langchain
transformers

# Serving
fastapi
flask`

const container: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const item: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }

const SetupContent = () => (
  <>
    <motion.div
      className="mb-12 pt-8 sm:mb-14 md:pt-16"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="mb-8 border-b border-md-outline/20 pb-6">
        <h1 className="mb-4 font-display text-3xl font-bold tracking-tight text-md-on-background md:text-4xl">My Setup</h1>
        <p className="text-[15px] leading-relaxed text-md-on-surface-variant sm:text-base">
          The machine, tools and libraries I use to take AI models from a notebook to production.
        </p>
      </div>
    </motion.div>

    <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} className="mb-12 sm:mb-14">
      <GridSectionHeader title="Environment" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {environment.map(({ label, value, href, Icon }) => (
          <motion.div key={label} variants={item} className="flex items-start gap-3 rounded-xl border border-md-outline/20 bg-md-surface-variant/15 p-4">
            <Icon size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0">
              <p className="mono text-md-on-surface-variant">{label}</p>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-md-on-background underline decoration-md-outline/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {value} <ExternalLink size={12} className="shrink-0" />
                </a>
              ) : (
                <p className="mt-1.5 text-sm font-medium text-md-on-background">{value}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>

    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="mb-12 sm:mb-14"
    >
      <GridSectionHeader title="Python Toolkit" />
      <CodeBlock code={pythonStack} language="text" filename="requirements I reach for" />
    </motion.section>

    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="mb-12 sm:mb-14"
    >
      <GridSectionHeader title="Stack by Area" />
      <div className="flex flex-col">
        {SKILL_GROUPS.map((g) => (
          <div key={g.area} className="border-b border-md-outline/20 py-4 last:border-b-0">
            <p className="mb-3 text-[17px] font-bold text-md-on-background">{g.area}</p>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <TechBadge key={s} name={s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  </>
)

export default SetupContent
