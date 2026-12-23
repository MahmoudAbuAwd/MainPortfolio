import { CONTENT } from "@/lib/site-content"

/** Illustrated avatar (public/avatar.png) used in the hero and the profile hover cards. */
const Avatar = ({ className = "" }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/avatar.png"
    alt={CONTENT.name}
    width={512}
    height={512}
    className={`rounded-full bg-white object-cover ${className}`}
    decoding="async"
  />
)

export default Avatar
