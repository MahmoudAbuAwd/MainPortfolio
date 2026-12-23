"use client"

import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search } from "lucide-react"

import Magnetic from "./Magnetic"
import CommandPalette from "./CommandPalette"
import { CONTENT, NAV_LINKS } from "@/lib/site-content"

export const isActivePath = (pathname: string, to: string) =>
  to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`)

type ToggleEvent = { clientX: number; clientY: number }

const Header = () => {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)

  // Read the theme the inline script in <head> already applied.
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  const applyTheme = (dark: boolean) => {
    const root = document.documentElement
    root.classList.toggle("dark", dark)
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#121212" : "#FAFAFA")
    setIsDark(dark)
  }

  const toggleDark = (e: ToggleEvent) => {
    const next = !document.documentElement.classList.contains("dark")
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme(next)
      return
    }
    const { clientX: x, clientY: y } = e
    const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = doc.startViewTransition(() => applyTheme(next))
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: "ease-out", pseudoElement: "::view-transition-new(root)" },
      )
    })
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // D / L switch theme when not typing.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isInput =
        target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key.toLowerCase() === "d" && !document.documentElement.classList.contains("dark")) applyTheme(true)
      if (e.key.toLowerCase() === "l" && document.documentElement.classList.contains("dark")) applyTheme(false)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 pb-2 pt-4">
        {/* Soft blur gradient background when scrolled */}
        <div
          className={`pointer-events-none absolute inset-0 -bottom-8 transition-opacity duration-500 ${isScrolled ? "opacity-100" : "opacity-0"}`}
          style={{
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
          }}
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-md-background transition-opacity duration-500 ${isScrolled ? "opacity-0" : "opacity-100"}`}
        />

        <div className="relative z-10 mx-auto flex max-w-2xl items-center justify-between px-6 sm:px-8">
          <nav className="hidden items-center gap-1 sm:flex md:gap-2" aria-label="Main">
            {NAV_LINKS.map(({ to, label }) => {
              const active = isActivePath(pathname, to)
              return (
                <Link
                  key={to}
                  href={to}
                  aria-current={active ? "page" : undefined}
                  className={`px-2 py-1 text-[15px] transition-colors md:px-2.5 ${
                    active
                      ? "font-bold uppercase text-md-on-background"
                      : "font-medium text-md-on-surface-variant hover:text-md-on-background"
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          <Link href="/" className="font-display text-lg text-md-on-background sm:hidden">
            {CONTENT.name}
          </Link>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.15}>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-md-outline/30 bg-md-surface px-2.5 py-1.5 text-[13px] text-md-on-surface-variant shadow-sm transition hover:border-md-outline"
                aria-label="Open search"
              >
                <Search size={14} />
                <span className="hidden opacity-70 sm:inline">⌘</span>
                <span className="hidden opacity-70 sm:inline">K</span>
              </button>
            </Magnetic>

            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={(e: ReactMouseEvent) => toggleDark(e)}
                className="group relative flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full p-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="Toggle theme (Press D or L)"
              >
                <span className="pointer-events-none absolute -bottom-9 left-1/2 z-50 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-md-outline/30 bg-md-surface-variant px-2 py-1 text-[11px] font-medium text-md-on-surface-variant opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 sm:block">
                  Theme (D / L)
                </span>
                {isDark ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-md-on-surface-variant">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-md-on-surface-variant">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <CommandPalette open={searchOpen} setOpen={setSearchOpen} isDark={isDark} toggleDark={toggleDark} />
    </>
  )
}

export default Header
