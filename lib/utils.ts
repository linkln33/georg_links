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
  { name: "AI Integration", level: 95, color: "linear-gradient(to right, #a855f7, #ec4899)" },
  { name: "TypeScript / JavaScript", level: 95, color: "linear-gradient(to right, #6366f1, #a855f7)" },
  { name: "React / Next.js", level: 95, color: "linear-gradient(to right, #3b82f6, #6366f1)" },
  { name: "E-Commerce / Stripe", level: 90, color: "linear-gradient(to right, #06b6d4, #3b82f6)" },
  { name: "UI/UX", level: 90, color: "linear-gradient(to right, #22c55e, #06b6d4)" },
  { name: "Python", level: 85, color: "linear-gradient(to right, #eab308, #22c55e)" },
  { name: "Consumer Apps", level: 85, color: "linear-gradient(to right, #f97316, #eab308)" },
  { name: "Web3 / Smart Contracts", level: 75, color: "linear-gradient(to right, #ef4444, #f97316)" },
]

export const projectsData = [
  {
    id: 1,
    title: "iZimate - AI-Powered Platform",
    description: "An intelligent platform leveraging AI to deliver smart solutions. Features modern design, seamless user experience, and cutting-edge technology integration for optimal performance.",
    image: "/izimate.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "AI/ML", "Vercel"],
    github: "https://github.com/linkln33/izimate",
    demo: "https://izimate.com/",
    featured: true
  },
  {
    id: 2,
    title: "Chewing Bears - Premium E-Commerce",
    description: "A premium e-commerce store offering curated products with a focus on quality and customer experience. Built with modern web technologies for seamless shopping and checkout.",
    image: "/chewingbears.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce", "Stripe"],
    github: "https://github.com/linkln33/chewingbears",
    demo: "https://chewingbears.com/",
    featured: true
  },
  {
    id: 3,
    title: "BuzzLinks - Creator Monetization",
    description: "An all-in-one platform for creators to build, grow, and monetize their audience. Features digital product sales, bio links, booking systems, and analytics dashboard.",
    image: "/bazz-links.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "MongoDB"],
    github: "https://github.com/linkln33/buzzlinks",
    demo: "https://buzzlinks.netlify.app",
    featured: true
  },
  {
    id: 4,
    title: "Brander - AI-Powered Branding",
    description: "Advanced branding and design platform powered by AI to help businesses create compelling visual identities, logos, and marketing materials with intelligent automation.",
    image: "/brander.png",
    tech: ["React", "Node.js", "AI/ML", "Canvas API", "Figma API"],
    github: "https://github.com/linkln33/brander",
    demo: "https://brander.netlify.app",
    featured: true
  },
  {
    id: 5,
    title: "Nova - Modern Consumer Platform",
    description: "A cutting-edge consumer platform featuring modern design, responsive layouts, and advanced functionality. Built with the latest technologies for optimal performance and user experience.",
    image: "/nova.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "https://github.com/linkln33/nova",
    demo: "https://lom.wtf/",
    featured: true
  },
  {
    id: 6,
    title: "Soul Links - Social Connection App",
    description: "A social and wellness platform designed to connect like-minded individuals through meaningful experiences, meditation, and personal growth journeys.",
    image: "/soul-links.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "https://github.com/linkln33/soul-links",
    demo: "https://soulmates.quest/",
    featured: true
  },
  {
    id: 7,
    title: "ChadEmpire - Gaming Platform",
    description: "A cutting-edge gaming platform featuring immersive experiences, digital assets, and modern gameplay mechanics. Built with modern technologies for the next generation of gaming.",
    image: "/chadempire.png",
    tech: ["Next.js", "TypeScript", "Gaming", "UI/UX", "Animation"],
    github: "https://github.com/linkln33/ChadEmpire",
    demo: "https://chadempire.wtf",
    featured: true
  },
  {
    id: 8,
    title: "PalmHeist - Gaming Experience",
    description: "An immersive gaming platform featuring palm tree-themed adventures, unique mechanics, and engaging user experiences. Built for players who love exploration and discovery.",
    image: "/palmheist.png",
    tech: ["Next.js", "TypeScript", "Gaming", "UI/UX", "Animation"],
    github: "https://github.com/linkln33/palmheist",
    demo: "https://www.palmheist.com",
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
