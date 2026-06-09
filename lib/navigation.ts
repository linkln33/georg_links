import { Github, Linkedin, Twitter, Mail } from "lucide-react"

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
]

export const socialIcons: Record<string, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail
}

export function scrollToSection(target: string) {
  const selector = target.startsWith("#") ? target : `#${target}`
  const element = document.querySelector(selector)
  element?.scrollIntoView({ behavior: "smooth" })
}
