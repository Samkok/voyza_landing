'use client'

import { useEffect, useRef, useState } from 'react'
import { Heading, LegPill, RailSeg, StopHead, afterLine } from './line'

// The eight App Store frames of version 2.0, stitched in upload order. They
// were made as one strip: Day 1 of a Lisbon trip, one red line across every
// frame, each frame a stop at the time the app planned it.
const FRAMES = [
  'Your day, in order',
  '40 minutes back',
  'Every stop on the clock',
  'No closed doors',
  'Open when you arrive',
  'Four days, four lines',
  'Plan it together',
  'The whole trip on one map',
]

// Large screens pan the strip as the page scrolls; small screens, and anyone
// who prefers less motion, swipe it, snapping frame by frame.
export default function GalleryPan() {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const [pan, setPan] = useState(false)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px) and (min-height: 760px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const decide = () => setPan(wide.matches && !motion.matches)
    decide()
    wide.addEventListener('change', decide)
    motion.addEventListener('change', decide)
    return () => {
      wide.removeEventListener('change', decide)
      motion.removeEventListener('change', decide)
    }
  }, [])

  useEffect(() => {
    const o = outer.current
    const t = track.current
    if (!o || !t) return
    if (!pan) {
      o.style.height = ''
      t.style.transform = ''
      return
    }
    let dist = 0
    let raf = 0
    const update = () => {
      raf = 0
      const p = dist > 0 ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / dist)) : 0
      t.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`
    }
    const measure = () => {
      dist = Math.max(0, t.getBoundingClientRect().width - window.innerWidth)
      o.style.height = `${window.innerHeight + dist}px`
      update()
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(raf)
    }
  }, [pan])

  return (
    <section id="app" aria-labelledby="app-title" className={`stop-section ${pan ? 'pt-0' : ''}`}>
      <RailSeg />
      <div ref={outer} className="relative">
        {/* Sticky boxes stack on their own, so this one is lifted above the line's fill. */}
        <div className={pan ? 'sticky top-0 z-[3] flex h-screen flex-col justify-center overflow-hidden pt-16' : ''}>
          <header className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <StopHead marker={2} time="10:24 AM" place="Time Out Market" />
            <div className={`${afterLine} mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6`}>
              <div>
                <Heading id="app-title">Eight screens, one day.</Heading>
              </div>
              <p className="max-w-md text-[17px] leading-relaxed text-ink-soft lg:pb-2">
                Every screen is a real capture of VoyZa planning Day 1 of a four-day Lisbon trip. The red line is that day, and each frame
                is a stop at the time the app planned it.
              </p>
            </div>
          </header>

          <div
            className={
              pan
                ? 'mt-7'
                : 'mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            }
          >
            <div
              ref={track}
              className="relative z-[3] w-max pl-[calc(max(0px,(100%_-_72rem)/2)_+_var(--pad)_+_var(--gut))] pr-[calc(max(0px,(100%_-_72rem)/2)_+_var(--pad)_+_1rem)] will-change-transform"
            >
              <div className="relative">
                <span aria-hidden="true" className="absolute inset-0 translate-x-[12px] translate-y-[12px] rounded-[6px] bg-pale-strong" />
                <div className="relative overflow-hidden rounded-[6px] border-2 border-ink bg-white">
                  <img
                    src="/brand/app-gallery.webp"
                    width={5892}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                    alt={`VoyZa's eight App Store screens in a row, one red route line running across them: ${FRAMES.join('; ')}.`}
                    className={pan ? 'block h-[clamp(18rem,calc(100vh_-_28rem),38rem)] w-auto' : 'block h-[min(66vh,520px)] w-auto'}
                  />
                  {!pan &&
                    FRAMES.map((f, i) => (
                      <span
                        key={f}
                        aria-hidden="true"
                        className="absolute inset-y-0 snap-start"
                        style={{ left: `${(i * 100) / FRAMES.length}%`, width: `${100 / FRAMES.length}%`, scrollMarginLeft: 'calc(var(--pad) + var(--gut))' }}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${pan ? 'mt-7' : 'mt-4'}`}>
            <div className={afterLine}>
              {pan ? (
                <div className="flex items-center gap-5 font-display text-[14px] font-semibold uppercase tracking-[.06em] text-ink-soft">
                  <span>
                    <span className="text-route">9:00 AM</span> · Memmo Alfama
                  </span>
                  <span className="relative h-[4px] flex-1 overflow-hidden bg-line">
                    <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-route" />
                  </span>
                  <span>
                    <span className="text-route">2:26 PM</span> · Back at the stay
                  </span>
                </div>
              ) : (
                <p className="font-display text-[15px] font-semibold uppercase tracking-[.06em] text-ink-soft" aria-hidden="true">
                  Swipe along the day <span className="text-route">→</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <LegPill leg={{ icon: 'walk', text: '3 min' }} />
    </section>
  )
}
