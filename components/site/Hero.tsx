"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Github, Info, Linkedin, Mail, MapPin, Pause, Play, Twitter } from "lucide-react"

import Avatar from "./Avatar"
import { CONTENT, ROLES } from "@/lib/site-content"

type Spotify = {
  isPlaying: boolean
  title?: string
  artist?: string
  songUrl?: string
  progressMs?: number
  durationMs?: number
  previewUrl?: string | null
}

type GitHubUser = { name?: string; login?: string; bio?: string; location?: string; public_repos?: number; followers?: number }

/* OpenStreetMap embed centred on Amman (shown inside the location hover card). */
const AMMAN_MAP =
  "https://www.openstreetmap.org/export/embed.html?bbox=35.83%2C31.90%2C36.00%2C32.01&layer=mapnik&marker=31.9539%2C35.9106"

/** Inline tech mention with its icon, as in the original bio. */
const Tech = ({ icon, name }: { icon: string; name: string }) => (
  <span className="inline-flex items-center gap-1 font-medium text-md-on-background">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/images/tech-stack/${icon}`} alt="" className="inline-block h-3.5 w-3.5 object-contain" /> {name}
  </span>
)

const socialButton =
  "px-3.5 py-1.5 rounded-lg border border-md-outline/30 bg-md-surface-variant/20 hover:bg-md-surface-variant/50 text-md-on-surface-variant hover:text-md-on-background text-sm font-medium inline-flex items-center gap-2 transition-all shadow-xs"
const hoverCard =
  "absolute top-full left-0 mt-2 z-50 w-72 sm:w-80 max-w-[calc(100vw-3rem)] p-4 rounded-2xl bg-md-surface border border-md-outline/30 shadow-xl text-md-on-background pointer-events-auto"

const Hero = () => {
  const [spotify, setSpotify] = useState<Spotify | null>(null)
  const [progress, setProgress] = useState(0)
  const [github, setGithub] = useState<GitHubUser | null>(null)
  const [openCard, setOpenCard] = useState<string | null>(null)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlayingPreview, setIsPlayingPreview] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetch(`https://api.github.com/users/${CONTENT.github}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.message) setGithub(data)
      })
      .catch(() => {})
  }, [])

  // Spotify "now playing": the card only appears when /api/spotify is configured.
  useEffect(() => {
    let stop = false
    const fetchSpotify = () =>
      fetch("/api/spotify")
        .then((res) => (res.ok ? res.json() : null))
        .then((data: Spotify | null) => {
          if (stop || !data || !data.title) return
          setSpotify(data)
          if (data.progressMs !== undefined) setProgress(data.progressMs)
        })
        .catch(() => {})
    fetchSpotify()
    const poll = setInterval(fetchSpotify, 10000)
    return () => {
      stop = true
      clearInterval(poll)
    }
  }, [])

  useEffect(() => {
    if (!spotify?.isPlaying || !spotify.durationMs) return
    const interval = setInterval(() => setProgress((p) => Math.min(p + 1000, spotify.durationMs ?? p)), 1000)
    return () => clearInterval(interval)
  }, [spotify])

  const togglePreview = (e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!audioRef.current || !spotify?.previewUrl) return
    if (isPlayingPreview) {
      audioRef.current.pause()
      setIsPlayingPreview(false)
    } else {
      audioRef.current.src = spotify.previewUrl
      audioRef.current.play()
      setIsPlayingPreview(true)
    }
  }

  // Desktop: hover opens a card; a short grace period lets the pointer travel into it.
  const openOnHover = (id: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setOpenCard(id)
  }
  const closeOnHover = () => {
    hoverTimeoutRef.current = setTimeout(() => setOpenCard(null), 200)
  }
  // Touch: a disclosure button toggles the card.
  const toggleOnTap = (e: MouseEvent, id: string) => {
    e.preventDefault()
    e.stopPropagation()
    setOpenCard((prev) => (prev === id ? null : id))
  }

  useEffect(() => {
    if (!openCard) return
    const onPointerDown = (e: Event) => {
      if (!(e.target as HTMLElement)?.closest?.("[data-card-root]")) setOpenCard(null)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenCard(null)
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("touchstart", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("touchstart", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [openCard])

  useEffect(
    () => () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    },
    [],
  )

  const linkedin = CONTENT.social.find((s) => s.name === "LinkedIn")!.link
  const twitter = CONTENT.social.find((s) => s.name === "Twitter")!.link

  return (
    <section className="mb-12 sm:mb-14" aria-labelledby="hero-heading">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="flex flex-col gap-6"
      >
        {/* Banner & overlapping avatar */}
        <div className="relative w-full">
          <div className="w-full overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 shadow-xs dark:border-white/10 dark:bg-zinc-900 sm:rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/banner.gif"
              alt=""
              className="h-36 w-full object-cover object-center [image-rendering:pixelated] sm:h-48 md:h-56"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="-mt-10 px-3 sm:-mt-14 sm:px-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-[3.5px] border-md-background shadow-md ring-1 ring-black/10 dark:ring-white/10 sm:h-28 sm:w-28 sm:border-4">
              <Avatar className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="flex min-w-0 flex-col gap-1 px-1 pt-1">
          <h1 id="hero-heading" className="font-display text-2xl font-normal leading-[1.25] text-md-on-background sm:text-4xl">
            Hi, I&rsquo;m {CONTENT.name}
          </h1>

          <div className="flex h-[24px] items-center overflow-hidden text-sm font-medium text-md-on-surface-variant sm:h-[26px] sm:text-base">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 12, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(2px)" }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block tracking-wide"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Location with hover map card */}
          <div className="mt-0.5 flex items-center gap-1.5">
            <div
              className="relative inline-flex w-fit items-center"
              data-card-root
              onMouseEnter={() => openOnHover("map")}
              onMouseLeave={closeOnHover}
            >
              <a
                href="https://maps.google.com/?q=Amman,Jordan"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit cursor-pointer items-center gap-1.5 text-xs text-md-on-surface-variant transition-colors hover:text-md-on-background sm:text-sm"
                aria-label={`Location: ${CONTENT.location} (opens in Google Maps)`}
              >
                <MapPin size={14} className="shrink-0 text-accent opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="underline decoration-md-outline/60 decoration-dotted underline-offset-4 group-hover:decoration-md-on-background">
                  {CONTENT.location}
                </span>
              </a>
              <button
                type="button"
                onClick={(e) => toggleOnTap(e, "map")}
                className="-mr-1 p-1 text-md-on-surface-variant sm:hidden"
                aria-label="Show Amman map preview"
                aria-expanded={openCard === "map"}
              >
                <Info size={13} />
              </button>

              <AnimatePresence>
                {openCard === "map" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-3rem)] rounded-xl border border-md-outline/30 bg-md-surface p-2 shadow-xl backdrop-blur-md"
                  >
                    <div className="relative mb-2 h-32 w-full overflow-hidden rounded-lg border border-black/5 bg-neutral-100 dark:border-white/10 dark:bg-zinc-800">
                      <iframe
                        title="Map of Amman, Jordan"
                        src={AMMAN_MAP}
                        className="pointer-events-none h-[calc(100%+2rem)] w-full border-0 grayscale-[0.2] dark:invert dark:hue-rotate-180"
                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="relative flex items-center justify-center">
                          <span className="absolute h-4 w-4 animate-ping rounded-full bg-accent/40" />
                          <span className="relative h-2.5 w-2.5 rounded-full border-2 border-white bg-accent shadow-sm dark:border-black" />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-1 text-xs">
                      <span className="flex items-center gap-1 font-medium text-md-on-background">
                        <MapPin size={12} className="text-accent" />
                        {CONTENT.location}
                      </span>
                      <span className="text-[11px] text-md-on-surface-variant opacity-75">{CONTENT.coords}</span>
                    </div>
                    <p className="px-1 pt-1 text-[10px] text-md-on-surface-variant/70">Map © OpenStreetMap contributors</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-1.5 flex max-w-3xl flex-col gap-3.5">
          <p className="text-base leading-relaxed text-md-on-surface-variant sm:text-[17px]">
            I&rsquo;m an{" "}
            <span className="font-semibold text-md-on-background underline decoration-neutral-400 decoration-2 underline-offset-4 dark:decoration-neutral-500">
              AI Engineer
            </span>{" "}
            building intelligent applications with machine learning and deep learning, from research and model
            training through to production on the cloud. I use <Tech icon="Python.png" name="Python" />,{" "}
            <Tech icon="PyTorch.png" name="PyTorch" /> and <Tech icon="TensorFlow.png" name="TensorFlow" /> for deep
            learning, <Tech icon="langchain.png" name="LangChain" /> for RAG and agentic AI systems,{" "}
            <Tech icon="FastAPI.png" name="FastAPI" /> &amp; <Tech icon="Docker.png" name="Docker" /> for deployment, and{" "}
            <Tech icon="AWS.png" name="AWS" /> for the cloud.
          </p>
        </div>

        {/* Spotify (only when configured) */}
        {spotify && (
          <div className="group relative mt-1 flex w-fit flex-col">
            <p className="mb-1 text-sm text-md-on-surface-variant">
              Here&rsquo;s what I&rsquo;m <strong className="font-semibold text-md-on-background">listening</strong> to
            </p>
            <audio ref={audioRef} onEnded={() => setIsPlayingPreview(false)} />
            <div className="relative">
              <a
                href={spotify.songUrl || "https://open.spotify.com"}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-1.5 flex w-fit cursor-pointer items-center gap-3 rounded-full border border-md-outline/20 bg-md-surface-variant/30 px-4 py-2 text-sm text-md-on-surface-variant transition-all hover:bg-md-surface-variant/60 sm:text-base ${
                  spotify.isPlaying ? "spotify-playing-glow border-[#1DB954]/30" : ""
                }`}
              >
                <div className="relative flex shrink-0 items-center justify-center">
                  <svg viewBox="0 0 24 24" width="20" height="20" className={`text-[#1DB954] transition-transform ${spotify.previewUrl ? "group-hover:opacity-0" : "group-hover:scale-105"}`} fill="currentColor" aria-hidden>
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <div className="flex items-center gap-2">
                    <span className="flex shrink-0 items-center gap-1.5 font-medium transition-colors group-hover:text-md-on-background">
                      {spotify.isPlaying ? "Now playing" : "Last played"}
                      <span className="ml-1 flex h-3 shrink-0 items-end gap-[2px] opacity-80" aria-hidden>
                        {[1, 2, 3, 4].map((n) => (
                          <span
                            key={n}
                            className={`w-[2.5px] rounded-full bg-[#1DB954] transition-all ${spotify.isPlaying ? `animate-equalizer-${n}` : n === 2 ? "h-[6px]" : n === 3 ? "h-[4px]" : "h-[3px]"}`}
                          />
                        ))}
                      </span>
                    </span>
                    <span className="shrink-0 opacity-50">—</span>
                    <span className="max-w-[200px] truncate transition-colors group-hover:text-md-on-background sm:max-w-xs">
                      {spotify.title} • {spotify.artist}
                    </span>
                  </div>
                  {spotify.durationMs ? (
                    <div className="mt-1 h-[3px] w-full shrink-0 overflow-hidden rounded-full bg-md-outline/10">
                      <div
                        className="h-full bg-[#1DB954] transition-all duration-1000 ease-linear"
                        style={{ width: `${Math.min((progress / spotify.durationMs) * 100, 100)}%` }}
                      />
                    </div>
                  ) : null}
                </div>
              </a>
              {spotify.previewUrl && (
                <button
                  type="button"
                  onClick={togglePreview}
                  className="absolute inset-y-0 left-4 my-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#1DB954] text-black transition-opacity after:absolute after:-inset-2 after:content-[''] hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100"
                  aria-label={isPlayingPreview ? "Pause preview" : "Play preview"}
                >
                  {isPlayingPreview ? <Pause className="h-3 w-3 fill-current" /> : <Play className="ml-0.5 h-3 w-3 fill-current" />}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Social links */}
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-sm text-md-on-surface-variant">
            Here are my <strong className="font-semibold text-md-on-background">socials</strong>
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {/* GitHub with hover card */}
            <div className="relative" data-card-root onMouseEnter={() => openOnHover("github")} onMouseLeave={closeOnHover}>
              <a href={`https://github.com/${CONTENT.github}`} target="_blank" rel="noopener noreferrer" className={socialButton} aria-label="GitHub Profile">
                <Github size={16} strokeWidth={1.8} />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={(e) => toggleOnTap(e, "github")}
                className="-ml-1.5 p-1 text-md-on-surface-variant sm:hidden"
                aria-label="Show GitHub profile details"
                aria-expanded={openCard === "github"}
              >
                <Info size={13} />
              </button>
              <AnimatePresence>
                {openCard === "github" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className={hoverCard}
                    onMouseEnter={() => openOnHover("github")}
                    onMouseLeave={closeOnHover}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 shrink-0 border border-md-outline/20" />
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-bold leading-tight text-md-on-background sm:text-base">
                          {github?.name || CONTENT.name}
                        </span>
                        <span className="truncate font-mono text-xs text-md-on-surface-variant">@{github?.login || CONTENT.github}</span>
                      </div>
                    </div>
                    {github?.bio && <p className="mt-3 text-xs leading-relaxed text-md-on-surface-variant sm:text-[13px]">{github.bio}</p>}
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-md-on-surface-variant">
                      <MapPin size={13} className="shrink-0 opacity-70" />
                      <span>{github?.location || CONTENT.location}</span>
                    </div>
                    {github && (
                      <div className="mt-4 flex items-center gap-4 border-t border-md-outline/20 pt-3 text-xs sm:text-sm">
                        <div className="flex items-center gap-1.5">
                          <strong className="font-bold text-md-on-background">{github.public_repos}</strong>
                          <span className="text-md-on-surface-variant">Repositories</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <strong className="font-bold text-md-on-background">{github.followers}</strong>
                          <span className="text-md-on-surface-variant">Followers</span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* LinkedIn with hover card */}
            <div className="relative" data-card-root onMouseEnter={() => openOnHover("linkedin")} onMouseLeave={closeOnHover}>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={socialButton} aria-label="LinkedIn Profile">
                <Linkedin size={16} strokeWidth={1.8} />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={(e) => toggleOnTap(e, "linkedin")}
                className="-ml-1.5 p-1 text-md-on-surface-variant sm:hidden"
                aria-label="Show LinkedIn profile details"
                aria-expanded={openCard === "linkedin"}
              >
                <Info size={13} />
              </button>
              <AnimatePresence>
                {openCard === "linkedin" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className={hoverCard}
                    onMouseEnter={() => openOnHover("linkedin")}
                    onMouseLeave={closeOnHover}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 shrink-0 border border-md-outline/20" />
                      <div className="flex min-w-0 flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-bold leading-tight text-md-on-background sm:text-base">{CONTENT.name}</span>
                          <span className="rounded bg-[#0A66C2]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#0A66C2]">in</span>
                        </div>
                        <span className="truncate font-mono text-xs text-md-on-surface-variant">{CONTENT.linkedinSlug}</span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-md-on-surface-variant sm:text-[13px]">{CONTENT.headline}</p>
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-md-on-surface-variant">
                      <MapPin size={13} className="shrink-0 opacity-70" />
                      <span>{CONTENT.location}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-end border-t border-md-outline/20 pt-3 text-xs">
                      <span className="font-semibold text-[#0A66C2]">View profile ↗</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href={twitter} target="_blank" rel="noopener noreferrer" className={socialButton} aria-label="Twitter Profile">
              <Twitter size={16} strokeWidth={1.8} />
              <span>Twitter</span>
            </a>

            <a href={`mailto:${CONTENT.email}`} className={socialButton} aria-label="Send Email">
              <Mail size={16} strokeWidth={1.8} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
