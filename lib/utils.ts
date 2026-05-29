import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Generate a dynamic website preview image URL.
 * Uses a screenshot service so previews stay current without manual image uploads.
 */
export function getSitePreview(url: string): string {
  // thum.io provides direct screenshot images, no API key required
  return `https://image.thum.io/get/width/600/crop/800/noanimate/${encodeURIComponent(url)}`
}

export const skillsData = [
  { name: "Move", level: 100, color: "linear-gradient(to right, #a855f7, #ec4899)" },
  { name: "TypeScript / JavaScript", level: 95, color: "linear-gradient(to right, #6366f1, #a855f7)" },
  { name: "React / Next.js", level: 95, color: "linear-gradient(to right, #3b82f6, #6366f1)" },
  { name: "Solidity", level: 90, color: "linear-gradient(to right, #06b6d4, #3b82f6)" },
  { name: "UI/UX", level: 90, color: "linear-gradient(to right, #22c55e, #06b6d4)" },
  { name: "Rust", level: 85, color: "linear-gradient(to right, #eab308, #22c55e)" },
  { name: "Game Dev", level: 80, color: "linear-gradient(to right, #f97316, #eab308)" },
  { name: "AI for Web3", level: 75, color: "linear-gradient(to right, #ef4444, #f97316)" },
]

export const projectsData = [
  {
    id: 1,
    title: "ChadEmpire - Web3 Gaming Platform",
    description: "A cutting-edge Web3 gaming platform featuring blockchain integration, NFT assets, and immersive gaming experiences. Built with modern technologies for the next generation of gaming.",
    image: "/chadempire.png",
    tech: ["Next.js", "TypeScript", "Web3", "Blockchain", "Gaming"],
    github: "https://github.com/linkln33/ChadEmpire",
    demo: "https://chadempire.wtf",
    featured: true
  },
  {
    id: 2,
    title: "PalmHeist - Web3 Gaming Experience",
    description: "An immersive Web3 gaming platform featuring palm tree-themed adventures, blockchain integration, and unique gaming mechanics. Experience the future of decentralized gaming.",
    image: "/palmheist.png",
    tech: ["Next.js", "TypeScript", "Web3", "Gaming", "Blockchain"],
    github: "https://github.com/linkln33/palmheist",
    demo: "https://www.palmheist.com",
    featured: true
  },
  {
    id: 3,
    title: "BuzzLinks - Creator Monetization Platform",
    description: "An all-in-one platform for creators to build, grow, and monetize their audience. Features digital product sales, bio links, booking systems, and analytics dashboard.",
    image: "/bazz-links.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "MongoDB"],
    github: "https://github.com/linkln33/buzzlinks",
    demo: "https://buzzlinks.netlify.app",
    featured: true
  },
  {
    id: 4,
    title: "Nova - Modern Web Platform",
    description: "A cutting-edge web platform featuring modern design, responsive layouts, and advanced functionality. Built with the latest technologies for optimal performance and user experience.",
    image: "/nova.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "https://github.com/linkln33/nova",
    demo: "https://lom.wtf/",
    featured: true
  },
  {
    id: 5,
    title: "Soul Links - Spiritual Connection Platform",
    description: "A spiritual and wellness platform designed to connect like-minded individuals through meaningful experiences, meditation, and personal growth journeys.",
    image: "/soul-links.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "https://github.com/linkln33/soul-links",
    demo: "https://soulmates.quest/",
    featured: true
  },
  {
    id: 6,
    title: "Brander - AI-Powered Branding Platform",
    description: "Advanced branding and design platform powered by AI to help businesses create compelling visual identities, logos, and marketing materials.",
    image: "/brander.png",
    tech: ["React", "Node.js", "AI/ML", "Canvas API", "Figma API"],
    github: "https://github.com/linkln33/brander",
    demo: "https://brander.netlify.app",
    featured: true
  },
  {
    id: 7,
    title: "Chewing Bears - Premium Store",
    description: "A premium e-commerce store offering curated products with a focus on quality and customer experience. Built with modern web technologies for seamless shopping.",
    image: "/chewingbears.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce", "Stripe"],
    github: "https://github.com/linkln33/chewingbears",
    demo: "https://chewingbears.com/",
    featured: true
  },
  {
    id: 8,
    title: "GitHub Profile - Open Source",
    description: "My GitHub profile showcasing 20+ open-source repositories, Web3 projects, smart contracts, and contributions to the blockchain developer community.",
    image: "/github-profile.png",
    tech: ["Solidity", "Rust", "Move", "TypeScript", "Web3"],
    github: "https://github.com/linkln33",
    demo: "https://github.com/linkln33",
    featured: true
  },
]

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/linkln33",
    icon: "github"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/george-spasov-new/",
    icon: "linkedin"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/georglinks",
    icon: "twitter"
  },
  {
    name: "Email",
    url: "mailto:hello@georglinks.dev",
    icon: "mail"
  }
]
