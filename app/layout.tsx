import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'George - Full Stack Developer | AI, E-Commerce & Consumer Apps',
    template: '%s | George - Developer'
  },
  description: 'Expert Full Stack Developer with 5+ years experience building AI-powered consumer apps, e-commerce platforms, and modern web applications using TypeScript, Next.js, React, and Python.',
  keywords: [
    'Full Stack Developer',
    'AI Developer',
    'E-Commerce Developer',
    'Consumer App Developer',
    'TypeScript Developer',
    'Next.js Developer',
    'React Developer',
    'Web Developer',
    'UI/UX Developer',
    'Stripe Integration',
    'Python Developer',
    'George Links',
    'Portfolio'
  ],
  authors: [{ name: 'George Links', url: 'https://george1.space' }],
  creator: 'George Links',
  publisher: 'George Links',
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
  icons: {
    icon: '/geo-favi.png',
    shortcut: '/geo-favi.png',
    apple: '/geo-favi.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://george1.space',
    title: 'George - Full Stack Developer | AI, E-Commerce & Consumer Apps',
    description: 'Expert Full Stack Developer with 5+ years experience building AI-powered consumer apps, e-commerce platforms, and modern web applications.',
    siteName: 'George Links Portfolio',
    images: [
      {
        url: 'https://george1.space/george1.space.logo.jpg',
        width: 1200,
        height: 630,
        alt: 'George - Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'George - Full Stack Developer | AI, E-Commerce & Consumer Apps',
    description: 'Expert Full Stack Developer with 5+ years experience building AI-powered consumer apps, e-commerce platforms, and modern web applications.',
    images: ['https://george1.space/george1.space.logo.jpg'],
    creator: '@georglinks',
  },
  alternates: {
    canonical: 'https://george1.space',
  },
  category: 'technology',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen bg-background text-foreground">
          {children}
        </div>
      </body>
    </html>
  )
}
