"use client"

import { useEffect, useState } from "react"
import { ChevronUp } from "lucide-react"

const MobileScrollTop = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`btn-primary fixed right-4 z-[55] flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-3 shadow-md-elevation-3 transition-opacity bottom-[calc(env(safe-area-inset-bottom)+5rem)] sm:hidden ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-label="Scroll to top"
    >
      <ChevronUp size={20} />
    </button>
  )
}

export default MobileScrollTop
