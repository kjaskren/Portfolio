import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { aboutGallery } from '../data/content'

const AUTOPLAY_MS = 4500

export default function AboutCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const go = useCallback((next: number) => {
    setIndex(((next % aboutGallery.length) + aboutGallery.length) % aboutGallery.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => go(index + 1), AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [index, paused, go])

  const photo = aboutGallery[index]

  return (
    <div
      className="reveal relative w-full max-w-sm select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true)
        touchStartX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current !== null) {
          const delta = e.changedTouches[0].clientX - touchStartX.current
          if (delta > 40) go(index - 1)
          else if (delta < -40) go(index + 1)
        }
        touchStartX.current = null
        setPaused(false)
      }}
    >
      <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/5] bg-ink-800">
        <AnimatePresence mode="wait">
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.span
            key={photo.caption}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-4 left-4 text-bone-100 text-sm font-medium tracking-wide"
          >
            {photo.caption}
          </motion.span>
        </AnimatePresence>

        <button
          aria-label="Previous photo"
          onClick={() => go(index - 1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full bg-ink-900/40 text-bone-100 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity"
        >
          ‹
        </button>
        <button
          aria-label="Next photo"
          onClick={() => go(index + 1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full bg-ink-900/40 text-bone-100 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity"
        >
          ›
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {aboutGallery.map((g, i) => (
          <button
            key={g.src}
            aria-label={`Go to photo ${i + 1}`}
            onClick={() => go(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-6 bg-gold' : 'w-1.5 bg-ink-900/20 hover:bg-ink-900/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
