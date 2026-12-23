import Link from "next/link"
import { Terminal } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-8 py-12">
      <Terminal size={48} className="text-md-on-surface-variant/50" />
      <h1 className="font-display text-6xl font-bold text-md-on-background">404</h1>
      <p className="text-lg text-md-on-surface-variant">Page not found.</p>
      <Link href="/" className="rounded-full bg-md-on-background px-6 py-3 font-medium text-md-background transition-transform hover:scale-105">
        Go Home
      </Link>
    </div>
  )
}
