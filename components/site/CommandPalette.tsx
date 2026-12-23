"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import { AnimatePresence, motion } from "framer-motion"
import {
  BookOpen,
  Calculator,
  Download,
  ExternalLink,
  FileText,
  Folder,
  Home,
  Library,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react"

import TechBadge from "./TechBadge"
import { CONTENT, PROJECTS, SITE_URL, SKILL_GROUPS, projectSlug } from "@/lib/site-content"

type Props = {
  open: boolean
  setOpen: (open: boolean) => void
  isDark: boolean
  toggleDark: (e: { clientX: number; clientY: number }) => void
}

const askPrompt = encodeURIComponent(
  `Please review this text file at ${SITE_URL}/context.txt and summarize ${CONTENT.name}'s technical skills, project experience, and overall strengths.`,
)

/** Safe evaluator for simple arithmetic typed into the palette. */
function evaluate(query: string): number | null {
  if (!/^[0-9+\-*/().\s]+$/.test(query) || !/[0-9]/.test(query) || !/[+\-*/]/.test(query)) return null
  try {
    // Only digits, operators, dots, parentheses and spaces reach here.
    const result = Function(`"use strict"; return (${query})`)()
    return typeof result === "number" && Number.isFinite(result) ? result : null
  } catch {
    return null
  }
}

const CommandPalette = ({ open, setOpen, isDark, toggleDark }: Props) => {
  const router = useRouter()
  const [query, setQuery] = useState("")

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key?.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(true)
        setQuery("")
      }
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [setOpen])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const mathResult = evaluate(query)
  const go = (href: string) => {
    router.push(href)
    setOpen(false)
  }
  const openExternal = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer")
    setOpen(false)
  }

  const itemClassName =
    "flex items-center gap-4 p-3 rounded-xl cursor-pointer text-md-on-background hover:bg-md-surface-variant/80 aria-selected:bg-md-surface-variant/80 aria-selected:text-accent transition-colors"
  const groupClassName =
    "mt-4 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:mb-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-md-on-surface-variant"

  const pages = [
    { label: "Go to Home", href: "/", icon: Home },
    { label: "Go to Projects", href: "/projects", icon: Folder },
    { label: "Go to Resume", href: "/experience", icon: FileText },
    { label: "Go to Blog", href: "/blog", icon: BookOpen },
    { label: "Go to Resources", href: "/resources", icon: Library },
    { label: "Go to Setup", href: "/setup", icon: Terminal },
    { label: "Go to Contact", href: "/contact", icon: Mail },
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/20 px-4 pt-[10vh] backdrop-blur-md dark:bg-black/60"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-md-outline bg-md-surface shadow-2xl shadow-black/20"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
          >
            <Command className="flex h-full w-full flex-col bg-transparent" label="Search the site">
              <div className="flex shrink-0 items-center border-b border-md-outline bg-md-surface px-6 py-4">
                <Search size={22} className="mr-4 text-md-on-surface-variant" />
                <Command.Input
                  autoFocus
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Search pages, projects, skills, or type a command..."
                  className="min-w-0 flex-1 !border-none bg-transparent font-display text-lg text-md-on-background !shadow-none !outline-none !ring-0 placeholder:text-md-on-surface-variant/50 md:text-xl"
                />
                <span className="mono ml-4 shrink-0 rounded-md bg-md-surface-variant px-2 py-1 text-[10px] text-md-on-surface-variant sm:text-xs">
                  ESC
                </span>
              </div>

              <Command.List className="custom-scrollbar max-h-[60vh] flex-1 overflow-y-auto p-4">
                <Command.Empty className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-md-outline/30 bg-md-surface-variant/50">
                    <Search size={28} className="text-md-on-surface-variant/70" />
                  </div>
                  <p className="text-lg font-medium text-md-on-background">No results found.</p>
                  <p className="mt-2 max-w-xs text-sm text-md-on-surface-variant">We couldn&rsquo;t find anything matching your search.</p>
                </Command.Empty>

                {mathResult !== null && (
                  <Command.Group heading="Calculator" className={groupClassName}>
                    <Command.Item forceMount value={`math-${mathResult}`} className={itemClassName}>
                      <Calculator size={18} className="text-accent" />
                      <span className="font-mono text-lg font-bold text-md-on-background">= {mathResult}</span>
                    </Command.Item>
                  </Command.Group>
                )}

                <Command.Group heading="Ask About Me" className={groupClassName}>
                  {[
                    { name: "Ask Claude", icon: "claude.png", url: `https://claude.ai/new?q=${askPrompt}` },
                    { name: "Ask ChatGPT", icon: "chatgpt.png", url: `https://chatgpt.com/?q=${askPrompt}` },
                    { name: "Ask Gemini", icon: "gemini.png", url: `https://gemini.google.com/app?q=${askPrompt}` },
                  ].map((a) => (
                    <Command.Item key={a.name} value={a.name} onSelect={() => openExternal(a.url)} className={itemClassName}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/images/tech-stack/${a.icon}`} alt="" className="h-5 w-5 object-contain" />
                      <span className="font-medium">{a.name}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Navigation" className={groupClassName}>
                  {pages.map((p) => (
                    <Command.Item key={p.href} value={p.label} onSelect={() => go(p.href)} className={itemClassName}>
                      <p.icon size={18} className="text-md-on-surface-variant" />
                      <span className="font-medium">{p.label}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Actions" className={groupClassName}>
                  <Command.Item
                    value={isDark ? "Toggle Light Mode" : "Toggle Dark Mode"}
                    onSelect={() => {
                      toggleDark({ clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 })
                      setOpen(false)
                    }}
                    className={itemClassName}
                  >
                    {isDark ? <Sun size={18} className="text-md-on-surface-variant" /> : <Moon size={18} className="text-md-on-surface-variant" />}
                    <span className="font-medium">Toggle {isDark ? "Light" : "Dark"} Mode</span>
                    <span className="ml-auto hidden rounded-md border border-md-outline/30 bg-md-surface-variant/50 px-2 py-1 font-mono text-[10px] tracking-widest text-md-on-surface-variant sm:inline sm:text-xs">
                      D / L
                    </span>
                  </Command.Item>
                  <Command.Item value="Download Resume PDF CV" onSelect={() => openExternal("/Resume.pdf")} className={itemClassName}>
                    <Download size={18} className="text-md-on-surface-variant" />
                    <span className="font-medium">Download Résumé (PDF)</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Projects" className={groupClassName}>
                  {PROJECTS.map((p) => (
                    <Command.Item
                      key={p.id}
                      value={`${p.title} ${p.description} ${p.tags.join(" ")}`}
                      onSelect={() => go(`/projects/${projectSlug(p)}`)}
                      className={itemClassName}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-md-outline bg-md-background">
                        <span className="font-display font-bold text-accent">{p.title.charAt(0)}</span>
                      </div>
                      <div className="flex-1 truncate">
                        <span className="block truncate font-display font-medium text-md-on-background">{p.title}</span>
                        <span className="mt-0.5 block truncate text-sm text-md-on-surface-variant">{p.description}</span>
                      </div>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Skills" className={groupClassName}>
                  {SKILL_GROUPS.flatMap((g) =>
                    g.items.map((name) => (
                      <Command.Item key={`${g.area}-${name}`} value={`${name} ${g.area}`} className={itemClassName}>
                        <TechBadge name={name} />
                        <span className="ml-auto rounded-md border border-md-outline/30 bg-md-surface-variant/50 px-2 py-1 text-xs text-md-on-surface-variant">
                          {g.area}
                        </span>
                      </Command.Item>
                    )),
                  )}
                </Command.Group>

                <Command.Group heading="Social" className={groupClassName}>
                  {CONTENT.social.map((s) => (
                    <Command.Item key={s.name} value={s.name} onSelect={() => openExternal(s.link)} className={itemClassName}>
                      <ExternalLink size={18} className="text-md-on-surface-variant" />
                      <span className="font-medium">{s.name}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CommandPalette
