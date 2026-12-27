import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google'
import { SiteShell } from '@/components/site-shell'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://abuawd.com'

// Type system from st4nz/portfolio: Fraunces (display), Hanken Grotesk (body), JetBrains Mono (labels).
const fontDisplay = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-fraunces',
  display: 'swap',
})
const fontSans = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hanken',
  display: 'swap',
})
const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

/* Apply the saved (or system) theme before paint, so dark mode never flashes. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mahmoud AbuAwd',
  url: siteUrl,
  jobTitle: 'AI & Machine Learning Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Mahmoud AbuAwd — AI Engineer',
  },
  sameAs: [
    'https://github.com/MahmoudAbuAwd',
    'https://www.linkedin.com/in/mahmoud-abuawd-247290225/',
    'https://twitter.com/s9mod',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Amman',
    addressCountry: 'JO',
  },
  alumniOf: 'Al-Balqa Applied University',
  description:
    'AI & ML engineer crafting intelligent products, specializing in deep learning, NLP, MLOps, and generative AI solutions.',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mahmoud AbuAwd | AI Engineer Portfolio',
    template: '%s | Mahmoud AbuAwd',
  },
  description:
    'Explore Mahmoud AbuAwd’s AI engineering portfolio featuring machine learning, deep learning, NLP, MLOps, and generative AI work.',
  keywords: [
    'Mahmoud AbuAwd',
    'AI Engineer',
    'Machine Learning Portfolio',
    'Deep Learning',
    'MLOps',
    'Generative AI',
    'Artificial Intelligence Projects',
  ],
  authors: [{ name: 'Mahmoud AbuAwd', url: siteUrl }],
  creator: 'Mahmoud AbuAwd',
  publisher: 'Mahmoud AbuAwd',
  applicationName: 'Mahmoud AbuAwd Portfolio',
  category: 'technology',
  generator: 'Next.js',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: siteUrl,
    title: 'Mahmoud AbuAwd | AI Engineer Portfolio',
    description:
      'AI engineer showcasing projects in machine learning, deep learning, NLP, MLOps, and generative AI.',
    siteName: 'Mahmoud AbuAwd Portfolio',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Mahmoud AbuAwd, AI / ML Engineer',
      },
    ],
    firstName: 'Mahmoud',
    lastName: 'AbuAwd',
    username: 'MahmoudAbuAwd',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@s9mod',
    creator: '@s9mod',
    title: 'Mahmoud AbuAwd | AI Engineer Portfolio',
    description:
      'Discover AI and ML projects, case studies, and experience from Mahmoud AbuAwd.',
    images: ['/og.png'],
  },
  icons: {
    icon: '/command.png',
    apple: '/command.png',
  },
  verification: {
    google: ['wfNe4dC0_Gs0uv9mZErxak0e7SskKE1cCqMWudvcSC8', 'aq5RbQYjIu5R-p4Uejgu53IYhfiJKCkpJCR_TKh3n8M', 'JmeWfAYDJvmkK0lOnRREkGo7ZZNUP8C1nNLkESskqYI'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#FAFAFA',
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Favicon links */}
        <link rel="icon" href="/command.png" type="image/png" />
        {/* For Apple devices */}
        <link rel="apple-touch-icon" href="/command.png" />
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GGJLWFKNKW"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GGJLWFKNKW');
          `}
        </Script>
        <Script id="structured-data" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(jsonLd)}
        </Script>
      </head>
      <body
        className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <SiteShell>{children}</SiteShell>
      </body>
      </html>
    )
  }
