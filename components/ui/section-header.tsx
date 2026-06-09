"use client"

import { motion } from "framer-motion"

interface SectionHeaderProps {
  title: string
  subtitle: string
  gradient: string
  className?: string
  titleClassName?: string
  subtitleClassName?: string
}

export const SectionHeader = ({
  title,
  subtitle,
  gradient,
  className = "text-center mb-16",
  titleClassName = "text-4xl md:text-5xl font-bold mb-6",
  subtitleClassName = "text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed",
}: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={className}
    >
      <h2 className={`${titleClassName} bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
        {title}
      </h2>
      <p className={subtitleClassName}>
        {subtitle}
      </p>
    </motion.div>
  )
}
