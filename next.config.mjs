/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Short, shareable résumé links: abuawd.com/resume and abuawd.com/cv
  async redirects() {
    return [
      { source: "/resume", destination: "/Resume.pdf", permanent: false },
      { source: "/cv", destination: "/Resume.pdf", permanent: false },
      // Short, shareable photo links: abuawd.com/photo, /headshot, /personal-photo
      { source: "/photo", destination: "/Photo.jpg", permanent: false },
      { source: "/headshot", destination: "/Photo.jpg", permanent: false },
      { source: "/personal-photo", destination: "/Photo.jpg", permanent: false },
      // Common misspelling of the llms.txt standard file
      { source: "/llm.txt", destination: "/llms.txt", permanent: true },
    ]
  },
}

export default nextConfig
