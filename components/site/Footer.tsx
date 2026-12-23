import Link from "next/link"

import { CONTENT } from "@/lib/site-content"

const Footer = () => {
  return (
    <footer className="relative mt-2 w-full border-t border-md-outline/10 pb-10 pt-6 text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-1.5 px-6 text-xs text-md-on-surface-variant sm:px-8 sm:text-sm">
        <nav aria-label="Footer" className="mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
          {[
            ["Projects", "/projects"],
            ["Resume", "/experience"],
            ["Blog", "/blog"],
            ["Resources", "/resources"],
            ["Setup", "/setup"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="transition-colors hover:text-md-on-background">
              {label}
            </Link>
          ))}
        </nav>
        <p>
          Designed &amp; Developed by{" "}
          <a
            href={`https://github.com/${CONTENT.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-md-on-background decoration-neutral-400 underline-offset-4 transition-colors hover:underline"
          >
            {CONTENT.name}
          </a>
        </p>
        <p className="text-[11px] opacity-75 sm:text-xs">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
