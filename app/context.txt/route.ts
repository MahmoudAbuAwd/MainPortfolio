import { profileAsText } from "@/lib/profile"

/* Plain-text profile that the search box's "Ask Claude / ChatGPT / Gemini" buttons point to. */
export const dynamic = "force-static"

export function GET() {
  return new Response(profileAsText() + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
