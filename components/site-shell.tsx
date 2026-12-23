"use client"

import type { ReactNode } from "react"
import Script from "next/script"
import { MotionConfig } from "framer-motion"

import { Chatbot } from "@/components/chatbot"
import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import MobileScrollTop from "@/components/site/MobileScrollTop"
import MobileTabBar from "@/components/site/MobileTabBar"

/**
 * App shell adapted from st4nz/portfolio (MIT): sticky header, one centred
 * column framed by dotted grid lines, footer, phone tab bar. Plus the AI chatbot.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="mobile-app-shell min-h-screen bg-md-background pb-[calc(env(safe-area-inset-bottom)+5.5rem)] text-md-on-background sm:pb-0">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="mobile-main relative">
          <div className="relative mx-auto max-w-2xl px-6 pb-4 pt-6 sm:px-8 sm:pb-6 sm:pt-8">
            <div className="grid-line-v absolute bottom-0 left-0 top-0 hidden sm:block" />
            <div className="grid-line-v absolute bottom-0 right-0 top-0 hidden sm:block" />
            {children}
          </div>
          <Footer />
        </main>
        <MobileScrollTop />
        <MobileTabBar />
        <Chatbot />
      </div>
      {/* Pixel cat that follows the cursor (oneko.js, MIT). Skips itself under reduced motion. */}
      <Script src="/oneko.js" data-cat="/oneko.gif" strategy="lazyOnload" />
    </MotionConfig>
  )
}
