"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  ExternalLink,
  Instagram,
  Megaphone,
  Menu,
  Palette,
  Play,
  ShoppingBag,
  Sparkles,
  Target,
  UserRound,
  Video,
  X,
  Zap,
} from "lucide-react"
import { developmentProjects } from "@/lib/portfolio-data"
import { CreativeCarousel } from "@/components/creative-carousel"

const services = [
  {
    icon: Video,
    title: "Performance creative",
    text: "Short-form concepts, hooks, scripts, edits, and variations built for TikTok, Reels, and Meta campaigns.",
  },
  {
    icon: Target,
    title: "Creative strategy",
    text: "Customer research, angles, briefs, and structured testing that turn creative output into useful commercial learning.",
  },
  {
    icon: UserRound,
    title: "UGC & brand creators",
    text: "A consistent brand-owned creator persona for product demos, ad campaigns, social videos, and repeatable content—without depending on a new creator for every shoot.",
  },
  {
    icon: Palette,
    title: "Brand identity",
    text: "Positioning, visual direction, messaging, campaign concepts, and practical identity systems designed to stay consistent across ads, social media, and commerce.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce growth",
    text: "Shopify experiences, landing pages, merchandising, and conversion improvements that help traffic become revenue.",
  },
  {
    icon: Code2,
    title: "Custom development",
    text: "Custom features, applications, AI workflows, and Web3 products when an off-the-shelf solution is not enough.",
  },
]

const packages = [
  {
    name: "3 Video Shorts",
    price: "£20",
    note: "A quick creative starter pack",
    features: [
      "3 short-form ad creatives",
      "Vertical, ready-to-post format",
      "Built for TikTok, Reels, and Shorts",
      "Product-focused hooks and pacing",
      "Delivery scope confirmed before payment",
    ],
  },
  {
    name: "5 Video Shorts",
    price: "£35",
    note: "More creative angles to publish",
    features: [
      "5 short-form ad creatives",
      "Vertical, ready-to-post format",
      "Built for TikTok, Reels, and Shorts",
      "A mix of hooks and product angles",
      "Delivery scope confirmed before payment",
    ],
  },
  {
    name: "10 Video Shorts",
    price: "£50",
    note: "The strongest value for consistent content",
    featured: true,
    features: [
      "10 short-form ad creatives",
      "Vertical, ready-to-post format",
      "Built for TikTok, Reels, and Shorts",
      "Varied hooks, pacing, and product angles",
      "Delivery scope confirmed before payment",
    ],
  },
]

export function MarketingSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState("10 Video Shorts — £50")
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const choosePackage = (name: string) => {
    setSelectedPackage(name)
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("sending")
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    try {
      const response = await fetch("https://formspree.io/f/xlgvzkao", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Unable to send")
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  return (
    <main className="min-h-screen bg-[#0b0c0e] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0C0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#top" className="flex items-center gap-3 font-black tracking-tight" aria-label="George1.space home">
            <img src="/george1.space.logo.jpg" alt="George1.space" className="h-12 w-auto max-w-[190px] object-contain" />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#services" className="hover:text-[#00D4FF]">Services</a>
            <a href="#work" className="hover:text-[#00D4FF]">Work</a>
            <a href="#packages" className="hover:text-[#00D4FF]">Packages</a>
            <Link href="/development" className="hover:text-[#00D4FF]">Development</Link>
            <a href="#contact" className="rounded-full bg-[#00D4FF] px-5 py-3 text-[#0B0C0E] hover:bg-[#00FF88]">Start a project</a>
          </nav>
          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="grid gap-4 border-t border-white/10 px-5 py-5 font-semibold text-white md:hidden">
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a>
            <Link href="/development">Development</Link>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Start a project</a>
          </nav>
        )}
      </header>

      <section id="top" className="relative overflow-hidden border-b border-white/10 text-white">
        <div className="sera-moving-grid absolute inset-0 opacity-55" />
        <div className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#8000FF] blur-3xl opacity-30" />
        <div className="mx-auto grid min-h-[760px] max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
          <div className="relative z-10">
            <div className="sera-animated-border mb-7 inline-flex rounded-full p-[1px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#0B0C0E]/90 px-4 py-2 text-xs font-bold uppercase tracking-[.18em]">
                <span className="h-2 w-2 rounded-full bg-[#00FF88]" />
                Independent creative agency · Worldwide
              </div>
            </div>
            <h1 className="max-w-4xl text-[clamp(3.5rem,8vw,7.6rem)] font-black leading-[.86] tracking-[-.065em] text-white">
              FROM
              <span className="block bg-gradient-to-r from-[#00D4FF] via-[#00FF88] to-[#8000FF] bg-clip-text text-transparent">SCROLL</span>
              TO SALE.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
              A creative marketing partner for brands that need ad creatives, UGC-style creator systems, identity, social growth, and conversion-focused digital experiences.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#packages" className="sera-shimmer-button inline-flex items-center justify-center gap-2 rounded-full bg-[#00D4FF] px-7 py-4 font-bold text-[#0B0C0E] transition hover:-translate-y-1 hover:bg-[#00FF88]">
                Explore packages <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-[#00d4ff]">
                <Play className="h-4 w-4 fill-current" /> See the work
              </a>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/15 pt-6 text-sm text-white">
              <div><strong className="block text-2xl">Creative</strong><span className="text-white/55">that earns attention</span></div>
              <div><strong className="block text-2xl">Commerce</strong><span className="text-white/55">that converts</span></div>
              <div><strong className="block text-2xl">Code</strong><span className="text-white/55">that removes limits</span></div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -left-8 top-24 hidden rotate-[-8deg] rounded-2xl bg-[#00FF88] px-5 py-4 text-sm font-black text-[#0B0C0E] shadow-xl sm:block">HOOK → HOLD → CONVERT</div>
            <div className="relative ml-auto aspect-[4/5] max-w-[410px] overflow-hidden rounded-[2.5rem] bg-black p-3 shadow-2xl shadow-black/20 rotate-[3deg]">
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#00D4FF] via-[#8000FF] to-[#FF00FF] p-8 text-white">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[.18em]"><span>Creative system</span><span>01 / 03</span></div>
                <div className="absolute inset-x-7 bottom-8">
                  <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-[#0B0C0E] text-[#00D4FF]"><Video className="h-9 w-9" /></div>
                  <p className="text-4xl font-black leading-none tracking-tight">Make the first second impossible to ignore.</p>
                  <div className="mt-7 flex gap-2 text-xs font-bold"><span className="rounded-full bg-black/20 px-3 py-2">TIKTOK</span><span className="rounded-full bg-black/20 px-3 py-2">REELS</span><span className="rounded-full bg-black/20 px-3 py-2">META</span></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-7 left-0 max-w-[260px] -rotate-[3deg] rounded-2xl bg-white p-5 text-black shadow-xl">
              <BarChart3 className="mb-3 text-[#00D4FF]" />
              <p className="font-black">Creative decisions backed by customer insight and performance data.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-24 text-white lg:px-8">
        <div className="mb-14 grid gap-5 lg:grid-cols-2">
          <div>
            <p className="section-kicker">One connected growth system</p>
            <h2 className="section-title">The ad and the experience after the click.</h2>
          </div>
          <p className="max-w-xl self-end text-lg leading-8 text-white/60">We connect creative, customer psychology, brand identity, e-commerce, and development so every part of the customer journey supports the sale.</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.title} className="sera-spotlight-card group bg-[#121417] p-8 transition hover:bg-[#181b20] lg:p-10">
              <div className="mb-10 flex items-start justify-between"><service.icon className="h-8 w-8 text-[#00D4FF]" /><span className="text-sm font-bold text-white/30">0{index + 1}</span></div>
              <h3 className="text-2xl font-black">{service.title}</h3>
              <p className="mt-3 max-w-md leading-7 text-white/60">{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101216] py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div>
            <p className="section-kicker">More than a video supplier</p>
            <h2 className="section-title">Your creative marketing partner.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">George1.space works as an independent creative agency: shaping the brand, building the creator, producing the campaign, and improving what happens after the click.</p>
            <a href="#contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#00d4ff] px-6 py-4 font-black text-[#0b0c0e] transition hover:bg-[#00ff88]">Build a brand system <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: UserRound, title: "Brand-owned creator", text: "A distinctive on-camera or virtual persona your brand can use consistently across campaigns." },
              { icon: Video, title: "UGC-style production", text: "Native-looking demonstrations, hooks, stories, and variations built for paid and organic social." },
              { icon: Palette, title: "Identity & direction", text: "A coherent visual language, tone of voice, positioning, and campaign system." },
              { icon: Megaphone, title: "Ongoing marketing", text: "Creative planning, content production, testing ideas, and digital execution with one partner." },
            ].map(item => (
              <article key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/[.03] p-6">
                <item.icon className="h-7 w-7 text-[#00d4ff]" />
                <h3 className="mt-8 text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#08090B] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="section-kicker text-[#00D4FF]">Selected creative</p><h2 className="section-title max-w-3xl text-white">The work, full frame. No profile distractions.</h2><p className="mt-5 max-w-2xl leading-7 text-white/55">Individual beauty and product videos presented as a focused creative reel—not a social profile.</p></div>
          </div>
          <CreativeCarousel />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {["Product-first hooks", "Native vertical storytelling", "Creative variations for testing"].map((item, i) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 p-5"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#00FF88] text-xs font-black text-black">{i + 1}</span><span className="font-bold">{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="mx-auto max-w-7xl px-5 py-24 text-white lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center"><p className="section-kicker">Start small. Learn fast.</p><h2 className="section-title">Clear ways to work together.</h2><p className="mt-5 text-white/60">Launch pricing for the first client partnerships. Final scope is confirmed before payment.</p></div>
        <div className="grid gap-5 lg:grid-cols-3">
          {packages.map((item) => (
            <article key={item.name} className={`relative flex flex-col rounded-[2rem] border p-7 lg:p-8 ${item.featured ? "border-[#8000FF] bg-gradient-to-b from-[#171020] to-[#0B0C0E] text-white shadow-2xl shadow-[#8000FF]/15" : "border-white/15 bg-white/[.03]"}`}>
              {item.featured && <span className="absolute right-6 top-6 rounded-full bg-[#00FF88] px-3 py-1 text-xs font-black uppercase text-black">Best starting point</span>}
              <p className={`text-sm font-bold uppercase tracking-[.16em] ${item.featured ? "text-[#00FF88]" : "text-[#00D4FF]"}`}>{item.name}</p>
              <p className="mt-7 text-4xl font-black tracking-tight">{item.price}</p>
              <p className="mt-2 text-sm text-white/55">{item.note}</p>
              <ul className="my-8 grid gap-4 text-sm">
                {item.features.map(feature => <li key={feature} className="flex gap-3"><Check className={`h-5 w-5 shrink-0 ${item.featured ? "text-[#00FF88]" : "text-[#00D4FF]"}`} /><span>{feature}</span></li>)}
              </ul>
              <button onClick={() => choosePackage(`${item.name} — ${item.price}`)} className={`mt-auto rounded-full px-5 py-4 font-black ${item.featured ? "bg-[#00FF88] text-black hover:bg-white" : "bg-[#00D4FF] text-[#0B0C0E] hover:bg-[#00FF88]"}`}>Choose {item.name}</button>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-white/50">Worldwide projects can request a locally scoped proposal.</p>
      </section>

      <section className="border-y border-white/10 bg-[#101216] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="section-kicker">Beyond the campaign</p><h2 className="section-title max-w-3xl">Digital products built for growth.</h2></div>
            <Link href="/development" className="inline-flex items-center gap-2 font-black">View development work <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <a href="https://github.com/linkln2/GMV_MAX_ENGINE" target="_blank" rel="noreferrer" className="group mb-6 grid overflow-hidden rounded-[2rem] bg-black text-white lg:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-72 overflow-hidden bg-gradient-to-br from-[#00D4FF] via-[#8000FF] to-[#FF00FF] p-8 md:p-10">
              <span className="inline-flex rounded-full bg-black px-3 py-2 text-xs font-black uppercase tracking-[.15em] text-white">In development</span>
              <div className="absolute inset-x-8 bottom-8">
                <p className="text-xs font-black uppercase tracking-[.2em] text-black/55">Flagship creative technology</p>
                <p className="mt-3 text-5xl font-black leading-[.9] tracking-[-.05em] text-black">GMV MAX<br />CREATIVE ENGINE</p>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#00FF88]">From demand gap to testable ad package</p>
              <h3 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">A creative operating system for TikTok Shop.</h3>
              <p className="mt-5 max-w-2xl leading-7 text-white/65">Customer reviews, competitor signals, hooks, scripts, captions, overlays, validation gates, and Seedance-ready prompts—connected through a repeatable agent workflow.</p>
              <div className="mt-8 flex flex-wrap gap-2">{["Creative strategy", "AI orchestration", "TikTok Shop", "Performance loops"].map(item => <span key={item} className="rounded-full border border-white/15 px-3 py-2 text-xs font-bold">{item}</span>)}</div>
              <span className="mt-9 inline-flex items-center gap-2 font-black text-[#00D4FF]">Explore the system <ExternalLink className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </div>
          </a>
          <div className="grid gap-5 md:grid-cols-3">
            {developmentProjects.filter(project => project.featured).slice(0, 3).map(project => (
              <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0B0C0E]">
                <div className={`h-48 overflow-hidden bg-gradient-to-br ${project.accent}`}>{project.image && <img src={project.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}</div>
                <div className="p-6"><div className="flex items-center justify-between gap-3"><p className="text-xs font-black uppercase tracking-[.15em] text-[#00D4FF]">{project.label}</p><span className="shrink-0 rounded-full border border-white/15 px-2 py-1 text-[10px] font-black uppercase">{project.status}</span></div><h3 className="mt-3 text-2xl font-black">{project.title}</h3><p className="mt-3 text-sm leading-6 text-white/60">{project.outcome}</p></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-gradient-to-br from-[#001F29] via-[#23103B] to-[#0B0C0E] py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[.18em] text-[#00D4FF]">Start a project</p>
            <h2 className="mt-4 text-5xl font-black leading-[.95] tracking-[-.04em] md:text-7xl">Let’s make the next move useful.</h2>
            <p className="mt-7 max-w-lg text-lg leading-8 text-white/80">Tell us what you sell, where you are stuck, and what outcome matters. We’ll reply with a practical next step and confirmed scope.</p>
            <div className="mt-10 grid gap-4 text-sm font-bold"><p className="flex items-center gap-3"><Zap className="h-5 w-5" /> Replies within one business day</p><p className="flex items-center gap-3"><Sparkles className="h-5 w-5" /> Available for projects worldwide</p><p className="flex items-center gap-3"><Instagram className="h-5 w-5" /> Creative, commerce, and development</p></div>
          </div>
          <form onSubmit={submitInquiry} className="rounded-[2rem] border border-white/10 bg-[#F8FAFC] p-6 text-black shadow-2xl md:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="form-label">Name<input className="form-input" name="name" required placeholder="Your name" /></label>
              <label className="form-label">Email<input className="form-input" name="email" type="email" required placeholder="you@brand.com" /></label>
            </div>
            <label className="form-label mt-5">Brand / website<input className="form-input" name="brand" placeholder="Your company or URL" /></label>
            <label className="form-label mt-5">What do you need?
              <select className="form-input" name="package" value={selectedPackage} onChange={event => setSelectedPackage(event.target.value)}>
                <option>3 Video Shorts — £20</option><option>5 Video Shorts — £35</option><option>10 Video Shorts — £50</option><option>UGC / brand creator system</option><option>Brand identity</option><option>Ongoing marketing partnership</option><option>Shopify / CRO project</option><option>Custom development</option><option>Not sure yet</option>
              </select>
            </label>
            <label className="form-label mt-5">Project details<textarea className="form-input min-h-32 resize-y" name="message" required placeholder="What do you sell, what is not working, and what would a good result look like?" /></label>
            <button disabled={status === "sending"} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-4 font-black text-white hover:bg-[#2c2c2c] disabled:opacity-50">{status === "sending" ? "Sending…" : "Send project inquiry"}<ArrowRight className="h-4 w-4" /></button>
            {status === "sent" && <p className="mt-4 text-center text-sm font-bold text-green-700">Thanks—your inquiry is in. We’ll reply shortly.</p>}
            {status === "error" && <p className="mt-4 text-center text-sm font-bold text-red-700">The form could not send. Email hello@georglinks.dev instead.</p>}
          </form>
        </div>
      </section>

      <footer className="bg-[#08090B] py-10 text-white/60">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 text-sm md:flex-row lg:px-8"><p>© {new Date().getFullYear()} George1.space.</p><p>Creative and development services worldwide.</p></div>
      </footer>
    </main>
  )
}
