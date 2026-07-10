import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react"
import { developmentProjects, portfolioCategories } from "@/lib/portfolio-data"

export const metadata = {
  title: "Development Work",
  description: "Creative technology, Shopify commerce, consumer products, enterprise systems, and Web3 experiences for ambitious brands.",
}

export default function DevelopmentPage() {
  return (
    <main className="min-h-screen bg-[#f5f2ea] text-[#151515]">
      <header className="border-b border-black/10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-black"><ArrowLeft className="h-4 w-4" /> Back to growth studio</Link>
          <a href="/#contact" className="rounded-full bg-black px-5 py-3 text-sm font-black text-white hover:bg-[#ff5c35]">Discuss a build</a>
        </div>
      </header>

      <section className="border-b border-black/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-kicker">Product & development portfolio</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.5rem,8vw,7.8rem)] font-black leading-[.88] tracking-[-.06em]">SYSTEMS BUILT FOR REAL WORK.</h1>
          <p className="mt-8 max-w-3xl text-xl leading-8 text-black/60">Creative engines, Shopify themes, mobile marketplaces, enterprise ERP, and blockchain products—organized by the business capability each project proves.</p>
          <div className="mt-10 flex flex-wrap gap-2">{portfolioCategories.map(category => <a key={category} href={`#${category.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="rounded-full border border-black/15 bg-white/50 px-4 py-2 text-sm font-bold hover:bg-black hover:text-white">{category}</a>)}</div>
        </div>
      </section>

      {portfolioCategories.map((category, categoryIndex) => {
        const projects = developmentProjects.filter(project => project.category === category)
        return (
          <section key={category} id={category.toLowerCase().replace(/[^a-z]+/g, "-")} className={`py-24 ${categoryIndex % 2 ? "bg-white/55" : ""}`}>
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="mb-12 flex items-end justify-between gap-6 border-b border-black/15 pb-6">
                <div><p className="section-kicker">0{categoryIndex + 1}</p><h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">{category}</h2></div>
                <p className="hidden text-sm font-bold text-black/40 md:block">{projects.length} {projects.length === 1 ? "project" : "projects"}</p>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {projects.map(project => (
                  <article key={project.title} className="flex flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-[#f5f2ea]">
                    <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${project.accent}`}>
                      {project.image ? <img src={project.image} alt={`${project.title} project preview`} className="h-full w-full object-cover" /> : <div className="absolute inset-x-7 bottom-7 text-4xl font-black leading-none tracking-[-.05em] text-black/80">{project.title.toUpperCase()}</div>}
                      <span className="absolute left-5 top-5 rounded-full bg-black px-3 py-2 text-[10px] font-black uppercase tracking-[.14em] text-white">{project.status}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-7 md:p-9">
                      <p className="text-xs font-black uppercase tracking-[.18em] text-[#d83d17]">{project.label}</p>
                      <h3 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">{project.title}</h3>
                      <p className="mt-5 leading-7 text-black/65">{project.description}</p>
                      <p className="mt-5 border-l-4 border-[#b9ff66] pl-4 text-sm font-bold leading-6">{project.outcome}</p>
                      <ul className="mt-7 grid gap-2 sm:grid-cols-2">{project.capabilities.map(item => <li key={item} className="flex items-center gap-2 text-sm font-semibold"><Check className="h-4 w-4 text-[#ff5c35]" />{item}</li>)}</ul>
                      <a href={project.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 font-black text-white hover:bg-[#ff5c35]">{project.linkLabel} <ExternalLink className="h-4 w-4" /></a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="bg-[#b9ff66] py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8"><div><p className="font-black uppercase tracking-[.16em]">Have a product to build?</p><h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">Let’s remove the technical bottleneck.</h2></div><a href="/#contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-black px-7 py-4 font-black text-white">Discuss your project <ArrowRight className="h-4 w-4" /></a></div>
      </section>

      <footer className="bg-[#151515] py-10 text-sm text-white/60"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 md:flex-row lg:px-8"><p>© {new Date().getFullYear()} Performance Creative Studio.</p><p>Available for projects worldwide.</p></div></footer>
    </main>
  )
}
