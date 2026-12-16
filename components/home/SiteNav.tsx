'use client'

import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#app', label: 'The app' },
  { href: '#together', label: 'Together' },
  { href: '#plans', label: 'Free & Pro' },
  { href: '#faq', label: 'FAQ' },
]

/** `base` is '' on the home page (in-page anchors) and '/' elsewhere, so the links lead back to home. */
export default function SiteNav({ base = '' }: { base?: string }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? 'bg-white/95 shadow-[0_1px_0_#D3DDE8] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href={base || '#top'} className="flex items-center gap-2.5 rounded-key focus:outline-none focus-visible:ring-2 focus-visible:ring-action">
          <img src="/brand/voyza-icon.png" alt="" width={32} height={32} className="h-8 w-8 rounded-[8px]" />
          <span className="font-display text-[25px] font-bold leading-none text-ink">VoyZa</span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={base + l.href}
                className="font-display text-[16px] font-semibold uppercase tracking-[.05em] text-ink-soft underline-offset-[8px] transition-colors hover:text-ink hover:underline hover:decoration-action hover:decoration-[3px] focus:outline-none focus-visible:text-ink focus-visible:underline focus-visible:decoration-action"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#download"
          className="rounded-key bg-action px-4 py-2.5 font-display text-[16px] font-bold uppercase leading-none tracking-[.04em] text-white transition hover:bg-action-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2"
        >
          Get the app
        </a>
      </nav>
    </header>
  )
}
