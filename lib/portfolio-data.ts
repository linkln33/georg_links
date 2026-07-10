export const portfolioCategories = [
  "Creative technology",
  "E-commerce & Shopify",
  "Consumer products",
  "Enterprise systems",
  "Web3 & interactive",
] as const

export type PortfolioCategory = (typeof portfolioCategories)[number]

export type DevelopmentProject = {
  title: string
  label: string
  category: PortfolioCategory
  status: "Live" | "In development" | "Product build" | "Theme build"
  description: string
  outcome: string
  capabilities: string[]
  href: string
  linkLabel: string
  image?: string
  featured?: boolean
  accent: string
}

export const developmentProjects: DevelopmentProject[] = [
  {
    title: "GMV MAX Creative Engine",
    label: "TikTok Shop creative operating system",
    category: "Creative technology",
    status: "In development",
    description:
      "An agent-driven system that turns product demand signals, customer reviews, and competitor evidence into hooks, PASP scripts, captions, overlays, and Seedance-ready production prompts.",
    outcome: "A repeatable creative workflow designed to move from content gap to testable ad package in under an hour.",
    capabilities: ["Creative strategy", "TikTok Shop", "AI orchestration", "Performance loops"],
    href: "https://github.com/linkln2/GMV_MAX_ENGINE",
    linkLabel: "View system repository",
    accent: "from-[#ff5c35] to-[#ffb199]",
  },
  {
    title: "JuiceMaker",
    label: "Shopify & DTC commerce",
    category: "E-commerce & Shopify",
    status: "Live",
    description:
      "A product-led Shopify storefront combining video merchandising, product variants, bundles, conversion copy, and a focused purchase journey.",
    outcome: "Built to turn paid and organic product traffic into a clear shopping experience.",
    capabilities: ["Shopify", "E-commerce", "Product UX", "Conversion design"],
    href: "https://juicemaker.shop/",
    linkLabel: "Visit live store",
    image: "https://juicemaker.shop/cdn/shop/files/JuiceMaker_Portable_Electric_Juicer_Fresh_Juice_Maker.png?v=1781421577",
    featured: true,
    accent: "from-[#ff9c35] to-[#ffe066]",
  },
  {
    title: "Chewing Bears",
    label: "Custom Shopify theme",
    category: "E-commerce & Shopify",
    status: "Theme build",
    description:
      "A deeply customized Shopify storefront with cart upsells, delivery scheduling, product personalization, variant switching, shipping tools, product stories, and structured commerce data.",
    outcome: "Proof of hands-on Liquid theme work beyond page builders and surface-level store setup.",
    capabilities: ["Shopify Liquid", "Cart UX", "Theme sections", "Structured data"],
    href: "https://chewingbears.com/",
    linkLabel: "Visit live store",
    image: "/chewingbears.png",
    accent: "from-[#8b5cf6] to-[#d8b4fe]",
  },
  {
    title: "MamaPerfecta",
    label: "Headless commerce build",
    category: "E-commerce & Shopify",
    status: "Product build",
    description:
      "An e-commerce implementation covering storefront architecture, product presentation, hero merchandising, cart components, and Shopify theme migration planning.",
    outcome: "A flexible commerce foundation designed for brand storytelling and future storefront growth.",
    capabilities: ["Headless commerce", "Shopify migration", "Next.js", "Merchandising"],
    href: "https://github.com/linkln2/mamaperfecta",
    linkLabel: "View repository",
    accent: "from-[#ec4899] to-[#fbcfe8]",
  },
  {
    title: "Soulmates Quest",
    label: "Consumer product & retention",
    category: "Consumer products",
    status: "Live",
    description:
      "A complete mobile, backend, and acquisition ecosystem built around personalized compatibility, daily content, interactive onboarding, and intentional matching.",
    outcome: "A complete acquisition-to-retention journey for a distinctive consumer product.",
    capabilities: ["React Native", "Microservices", "Personalization", "Growth loops"],
    href: "https://www.soulmates.quest/",
    linkLabel: "Visit live product",
    image: "/soul-links.png",
    featured: true,
    accent: "from-[#7c3aed] to-[#c4b5fd]",
  },
  {
    title: "iZimate",
    label: "Multi-vertical marketplace",
    category: "Consumer products",
    status: "Product build",
    description:
      "A mobile and web marketplace spanning services, products, rentals, experiences, transport, and fundraising, with swipe discovery, booking, payments, chat, and provider tools.",
    outcome: "A broad marketplace architecture shaped into one consistent customer and provider experience.",
    capabilities: ["React Native", "Marketplace", "Stripe", "2,300+ tests"],
    href: "https://izimate.com/",
    linkLabel: "Visit product site",
    image: "/izimate.png",
    accent: "from-[#06b6d4] to-[#a5f3fc]",
  },
  {
    title: "BuzzLinks",
    label: "Creator commerce platform",
    category: "Consumer products",
    status: "Product build",
    description:
      "A creator platform bringing bio links, digital-product sales, bookings, payments, and analytics into one monetization experience.",
    outcome: "A practical bridge between audience growth and creator revenue.",
    capabilities: ["Next.js", "Stripe", "MongoDB", "Creator SaaS"],
    href: "https://buzzlinks.netlify.app",
    linkLabel: "Visit live demo",
    image: "/bazz-links.png",
    accent: "from-[#2563eb] to-[#93c5fd]",
  },
  {
    title: "DistributionOS",
    label: "Bulgarian distribution ERP",
    category: "Enterprise systems",
    status: "In development",
    description:
      "A mobile-first ERP for Bulgarian distribution companies covering van sales, routes, B2B wholesale, warehouse operations, fleet management, fiscal devices, and local compliance.",
    outcome: "Enterprise architecture combining ERPNext, Flutter, offline workflows, and Bulgarian regulatory requirements.",
    capabilities: ["ERPNext/Frappe", "Flutter", "Offline-first", "NRA compliance"],
    href: "https://github.com/linkln2/erp-distribution-os",
    linkLabel: "View system repository",
    accent: "from-[#0f766e] to-[#99f6e4]",
  },
  {
    title: "League of Memes",
    label: "Real-time Solana experience",
    category: "Web3 & interactive",
    status: "Live",
    description:
      "A Solana battle arena featuring wallet connectivity, live market-driven gameplay, leaderboards, NFT minting, and token-based mechanics.",
    outcome: "Complex data and blockchain interactions translated into an energetic consumer experience.",
    capabilities: ["Solana", "Real-time data", "Wallet UX", "Interactive product"],
    href: "https://lom.wtf/",
    linkLabel: "Visit live product",
    image: "/nova.png",
    featured: true,
    accent: "from-[#111827] to-[#4b5563]",
  },
  {
    title: "NOVA Bulgaria",
    label: "Digital nation architecture",
    category: "Web3 & interactive",
    status: "Product build",
    description:
      "A Cosmos-based digital governance concept spanning sovereign identity, contribution-based economics, decentralized voting, token design, and multilingual onboarding.",
    outcome: "A complex social and technical vision expressed through modular blockchain and product systems.",
    capabilities: ["Cosmos SDK", "Digital identity", "Governance", "Token economics"],
    href: "https://github.com/linkln33/nova-bulgaria-web",
    linkLabel: "View repository",
    accent: "from-[#059669] to-[#a7f3d0]",
  },
  {
    title: "ChadEmpire",
    label: "Gamified Sui platform",
    category: "Web3 & interactive",
    status: "Product build",
    description:
      "A gamified Web3 platform combining Sui wallet connectivity, staking, yield mechanics, community progression, and high-energy interactive design.",
    outcome: "Financial and blockchain mechanics packaged as an accessible game-like experience.",
    capabilities: ["Sui", "Staking", "Gamification", "Wallet integration"],
    href: "https://github.com/linkln33/ChadEmpire",
    linkLabel: "View repository",
    image: "/chadempire.png",
    accent: "from-[#f97316] to-[#fed7aa]",
  },
]
