import GridSectionHeader from "./GridSectionHeader"
import { CONTENT } from "@/lib/site-content"

const ScrolledTooFar = () => (
  <section className="text-center" aria-labelledby="cta-scrolled-heading">
    <GridSectionHeader title="Scrolled Too Far" className="!mb-0" />
    <div className="flex flex-col items-center justify-center pb-2 pt-6 sm:pb-4 sm:pt-8">
      <p className="mb-4 max-w-md text-sm text-md-on-surface-variant sm:text-base">
        If you&rsquo;ve read this far, you might be interested in what I do.
      </p>
      <a
        href={`mailto:${CONTENT.email}?subject=Let's%20Talk`}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-md-primary px-6 py-2.5 text-sm font-medium text-md-on-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 sm:text-base"
      >
        Let&rsquo;s Talk <span aria-hidden>&rarr;</span>
      </a>
      <p className="mt-3 text-xs text-md-on-surface-variant/75">
        When reaching out, please{" "}
        <a
          href="https://nohello.net/en/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-md-outline/60 decoration-dotted underline-offset-2 transition-colors hover:text-md-on-background hover:decoration-solid"
        >
          no hello
        </a>
        .
      </p>
    </div>
  </section>
)

export default ScrolledTooFar
