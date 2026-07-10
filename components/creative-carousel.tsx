"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react"

const latestVideoIds = [
  "2026-07-10_12-29-20", "2026-07-09_15-47-51", "2026-07-09_09-15-54", "2026-07-09_08-53-07",
  "2026-07-08_14-29-37", "2026-07-08_14-00-06", "2026-07-08_09-39-31", "2026-07-08_09-15-03",
  "2026-07-07_21-49-58", "2026-07-07_15-53-09", "2026-07-07_12-38-02", "2026-07-07_11-57-00",
  "2026-07-07_10-50-56", "2026-07-07_09-23-18", "2026-07-06_22-45-12", "2026-07-06_21-41-25",
  "2026-07-06_14-47-05", "2026-07-06_13-09-21", "2026-07-06_09-30-09", "2026-07-05_11-35-28",
  "2026-07-05_11-29-38", "2026-07-05_09-31-38", "2026-07-05_09-11-43", "2026-07-04_20-56-58",
  "2026-07-04_13-43-16", "2026-07-04_08-36-42", "2026-07-04_08-11-46", "2026-07-03_23-03-15",
  "2026-07-03_20-52-52", "2026-07-03_20-07-37",
]

// Source exports tend to place several versions of the same product together.
// This stable permutation spaces neighboring exports across the full reel.
const mixedOrder = [0, 11, 22, 3, 14, 25, 6, 17, 28, 9, 20, 1, 12, 23, 4, 15, 26, 7, 18, 29, 10, 21, 2, 13, 24, 5, 16, 27, 8, 19]

const videos = mixedOrder.map((sourceIndex, index) => ({
  src: `/showcase/latest-${latestVideoIds[sourceIndex]}.mp4`,
  poster: `/showcase/latest-${latestVideoIds[sourceIndex]}.jpg`,
  title: `Performance creative ${String(index + 1).padStart(2, "0")}`,
  type: index < 8 ? "Latest short-form work" : "Selected short-form work",
}))

function VideoCard({ video, index }: { video: (typeof videos)[number]; index: number }) {
  const cardRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setLoaded(true)
      },
      { threshold: 0.25, rootMargin: "120px" },
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = videoRef.current
    if (!element) return

    if (visible && playing) element.play().catch(() => setPlaying(false))
    else element.pause()
  }, [visible, playing])

  return (
    <article
      ref={cardRef}
      className="group relative aspect-[9/16] min-w-[76vw] snap-center overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0b0b0b] shadow-[0_30px_80px_rgba(0,0,0,.35)] sm:min-w-[43vw] lg:min-w-[28%] xl:min-w-[23%]"
    >
      <video
        ref={videoRef}
        src={loaded ? video.src : undefined}
        poster={video.poster}
        muted={muted}
        autoPlay
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
        onClick={() => setPlaying(value => !value)}
        onCanPlay={event => {
          if (visible && playing) event.currentTarget.play().catch(() => setPlaying(false))
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/45" />
      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[9px] font-black uppercase tracking-[.16em] backdrop-blur-md">
          Creative {String(index + 1).padStart(2, "0")}
        </span>
        <span className={`h-2 w-2 rounded-full ${visible && playing ? "animate-pulse bg-[#00FF88]" : "bg-white/35"}`} />
      </div>

      {!playing && (
        <button
          onClick={() => setPlaying(true)}
          className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/55 backdrop-blur"
          aria-label="Play video"
        >
          <Play className="ml-1 h-6 w-6 fill-current" />
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[9px] font-black uppercase tracking-[.16em] text-[#00D4FF]">{video.type}</p>
        <h3 className="mt-1.5 text-xl font-black leading-tight tracking-tight">{video.title}</h3>
        <div className="mt-4 flex gap-2 opacity-100 transition md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <button onClick={() => setPlaying(value => !value)} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/55 backdrop-blur" aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />}
          </button>
          <button onClick={() => setMuted(value => !value)} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/55 backdrop-blur" aria-label={muted ? "Unmute video" : "Mute video"}>
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
          <button onClick={() => videoRef.current?.requestFullscreen?.()} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/55 backdrop-blur" aria-label="View fullscreen">
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  )
}

export function CreativeCarousel() {
  const railRef = useRef<HTMLDivElement>(null)
  const [autoPaused, setAutoPaused] = useState(false)

  useEffect(() => {
    if (autoPaused) return

    const timer = window.setInterval(() => {
      const rail = railRef.current
      const firstCard = rail?.firstElementChild as HTMLElement | null
      if (!rail || !firstCard) return

      const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 0
      const step = firstCard.getBoundingClientRect().width + gap
      const reachedEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - step * 0.5

      rail.scrollTo({ left: reachedEnd ? 0 : rail.scrollLeft + step, behavior: "smooth" })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [autoPaused])

  const scroll = (direction: -1 | 1) => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({ left: direction * rail.clientWidth * 0.78, behavior: "smooth" })
  }

  return (
    <div
      className="relative mx-auto max-w-[1500px]"
      onMouseEnter={() => setAutoPaused(true)}
      onMouseLeave={() => setAutoPaused(false)}
      onTouchStart={() => setAutoPaused(true)}
      onTouchEnd={() => setAutoPaused(false)}
      onFocusCapture={() => setAutoPaused(true)}
      onBlurCapture={() => setAutoPaused(false)}
    >
      <div className="mb-5 flex items-center justify-between gap-4 px-1">
        <p className="max-w-md text-sm leading-relaxed text-white/45">
          Every card is a real, playable creative. Scroll the reel or open any video fullscreen.
        </p>
        <div className="flex shrink-0 gap-2">
          <button onClick={() => scroll(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[.04] transition hover:border-[#00D4FF] hover:text-[#00D4FF]" aria-label="Previous videos"><ArrowLeft className="h-4 w-4" /></button>
          <button onClick={() => scroll(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[.04] transition hover:border-[#00D4FF] hover:text-[#00D4FF]" aria-label="Next videos"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-8 [scrollbar-color:#00D4FF_transparent] [scrollbar-width:thin]"
      >
        {videos.map((video, index) => <VideoCard key={video.src} video={video} index={index} />)}
      </div>
    </div>
  )
}
