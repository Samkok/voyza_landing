'use client'

import { useEffect, useRef } from 'react'

/**
 * Fills the page's Day 1 line in as the reader scrolls, the way the app
 * draws a route once a day is optimized: solid behind, dashed ahead, and each
 * stop takes its colour as the line reaches it. Without script, or with
 * reduced motion, the CSS shows the whole line drawn.
 */
export default function DayLine() {
  const fill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = fill.current
    const root = el?.parentElement
    if (!el || !root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let top = -1
    let height = -1

    const update = () => {
      raf = 0
      const stations = Array.from(root.querySelectorAll<HTMLElement>('[data-station]'))
      if (stations.length < 2) return
      // Read everything first, then write.
      const rootTop = root.getBoundingClientRect().top
      const centres = stations.map((s) => {
        const r = s.getBoundingClientRect()
        return r.top + r.height / 2 - rootTop
      })
      const first = centres[0]
      const last = centres[centres.length - 1]
      const reach = window.innerHeight * 0.62 - rootTop
      const p = Math.min(1, Math.max(0, (reach - first) / (last - first)))

      if (Math.abs(first - top) > 0.5 || Math.abs(last - first - height) > 0.5) {
        top = first
        height = last - first
        el.style.top = `${top}px`
        el.style.height = `${height}px`
      }
      el.style.transform = `scaleY(${p.toFixed(4)})`
      stations.forEach((s, i) => s.classList.toggle('is-reached', centres[i] <= reach + 1))
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    // First paint: draw from the first stop down to where the reader is.
    update()
    el.dataset.ready = ''
    el.animate([{ transform: 'scaleY(0)' }, { transform: el.style.transform }], {
      duration: 1100,
      easing: 'cubic-bezier(.6,0,.3,1)',
    })

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(root)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return <span ref={fill} aria-hidden="true" className="rail-fill" />
}
