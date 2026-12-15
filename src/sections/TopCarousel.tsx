import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'

import { Container } from '../components/Container'
import { Photo } from '../components/Photo'
import { heroSlides } from '../content'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const
const AUTOPLAY_MS = 6500

export function TopCarousel() {
  const count = heroSlides.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = heroSlides[index]

  const go = useCallback(
    (to: number) => setIndex(((to % count) + count) % count),
    [count],
  )

  // Advance on a timer unless the pointer or keyboard focus is in the carousel,
  // or the visitor asked for reduced motion.
  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [paused, count])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Around the club"
      className="on-sea relative isolate overflow-hidden bg-abyss"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          go(index + 1)
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          go(index - 1)
        }
      }}
    >
      <div className="relative min-h-[clamp(420px,52vw,620px)]">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            aria-hidden
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <motion.div
              className="size-full"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 9, ease: 'linear' }}
            >
              <Photo name={slide.image} alt="" className="size-full" />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(49_0_8/0.62)_0%,rgb(49_0_8/0.12)_42%,rgb(49_0_8/0.86)_100%)]"
        />

        <Container wide className="relative flex min-h-[clamp(420px,52vw,620px)] flex-col justify-between pt-[110px] pb-8 md:pt-[136px] md:pb-12">
          <div aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.title.serif}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6, ease }}
              >
                <p className="text-[12px] font-medium tracking-[0.22em] text-brass uppercase">{slide.eyebrow}</p>
                <h2 className="mt-3 max-w-[16ch] text-[clamp(1.9rem,1rem+3vw,3.4rem)] leading-[1.04] font-medium tracking-[-0.03em] text-foam">
                  {slide.title.sans} <span className="font-serif font-normal tracking-[-0.02em] italic">{slide.title.serif}</span>
                </h2>
                <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-mist">{slide.body}</p>
                <Link
                  to={slide.to}
                  className="mt-7 inline-flex items-center gap-2 rounded-[8px] border border-white/35 px-5 py-3 text-[14px] font-medium text-foam transition-colors duration-(--duration-base) hov:bg-white/10"
                >
                  {slide.cta}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-end justify-between gap-6 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose a slide">
              {heroSlides.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
                  onClick={() => go(i)}
                  className={cx(
                    'h-1 rounded-full transition-all duration-(--duration-base)',
                    i === index ? 'w-10 bg-foam' : 'w-5 bg-white/35 hov:bg-white/65',
                  )}
                />
              ))}
              <span className="ml-2 text-[13px] tabular-nums text-haze">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => go(index - 1)}
                className="grid size-11 place-items-center rounded-full border border-white/35 text-foam transition-colors duration-(--duration-base) hov:bg-white/10"
              >
                <ArrowLeft aria-hidden className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => go(index + 1)}
                className="grid size-11 place-items-center rounded-full border border-white/35 text-foam transition-colors duration-(--duration-base) hov:bg-white/10"
              >
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
