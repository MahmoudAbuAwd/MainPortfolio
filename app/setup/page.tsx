import type { Metadata } from "next"

import PageWrapper from "@/components/site/PageWrapper"
import SetupContent from "@/components/site/SetupContent"

export const metadata: Metadata = {
  title: "Setup",
  description: "The machine, tools and libraries Mahmoud AbuAwd uses to build AI products.",
  alternates: { canonical: "https://abuawd.com/setup" },
}

export default function SetupPage() {
  return (
    <PageWrapper>
      <SetupContent />
    </PageWrapper>
  )
}
