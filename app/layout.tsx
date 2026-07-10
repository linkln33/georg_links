import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://george1.space"),
  title: {
    default: "Creative Marketing Agency | Ads, UGC & Brand Growth",
    template: "%s | George1.space",
  },
  description: "A worldwide creative marketing partner for short-form ads, UGC creator systems, brand identity, social growth, Shopify, and custom development.",
  keywords: ["creative marketing agency", "performance creative", "UGC creator", "virtual creator", "brand identity", "TikTok ads", "Meta creative", "Shopify development", "ecommerce growth", "creative strategist"],
  authors: [{ name: "George1.space" }],
  creator: "George1.space",
  icons: { icon: "/geo-favi.png", apple: "/geo-favi.png" },
  openGraph: {
    type: "website",
    title: "From scroll to sale — George1.space",
    description: "Short-form ads, UGC creator systems, brand identity, e-commerce growth, and development for modern brands.",
    images: ["/george1.space.logo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "From scroll to sale — George1.space",
    description: "Short-form ads, UGC creator systems, brand identity, e-commerce growth, and development for modern brands.",
    images: ["/george1.space.logo.jpg"],
  },
}

export const viewport = { width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.className} antialiased`}>{children}</body></html>
}
