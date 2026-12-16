import type { CSSProperties, ReactNode } from 'react'
import Footer from './Footer'
import RevealObserver from './home/RevealObserver'
import SiteNav from './home/SiteNav'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** Keeps hyphenated words such as "multi-day" on one line; the text itself is unchanged. */
const keepHyphens = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))

/** Every page other than home: the shared nav, grid paper, and the dark footer. */
export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav base="/" />
      <main className="lines-grid font-body text-ink">{children}</main>
      <Footer />
      <RevealObserver />
    </>
  )
}

/** Page heading: kicker, title in condensed capitals, lead, a meta line, and the line that starts the page. */
export function PageHeader({
  kicker,
  title,
  titleAccent,
  lead,
  meta,
}: {
  kicker: string
  /** With `titleAccent`, the title's last words. Together they read as one title. */
  title: string
  titleAccent?: string
  lead?: ReactNode
  meta?: ReactNode
}) {
  return (
    <header>
      <p className="rise font-display text-[16px] font-bold uppercase leading-none tracking-[.07em] text-action-ink" style={d(40)}>
        {kicker}
      </p>
      <h1
        className="rise mt-5 text-balance font-display text-[clamp(2.75rem,6.6vw,4.75rem)] font-bold uppercase leading-[.92] tracking-[-.005em] text-ink"
        style={d(120)}
      >
        {keepHyphens(title)}
        {titleAccent && <> {keepHyphens(titleAccent)}</>}
      </h1>
      <span aria-hidden="true" className="rise mt-6 block h-[8px] w-[clamp(4rem,6vw,6rem)] bg-action" style={d(160)} />
      {lead && (
        <p className="rise mt-7 text-[20px] leading-relaxed text-ink-soft sm:text-[21px]" style={d(220)}>
          {lead}
        </p>
      )}
      {meta && (
        <div className="rise mt-6 space-y-1.5 font-display text-[14px] font-semibold uppercase tracking-[.07em] text-ink-mute" style={d(300)}>
          {meta}
        </div>
      )}
      {/* The page's route starts here: from a flag, along the red line, to its first stop. */}
      <div aria-hidden="true" className="relative mt-10 h-9">
        <span className="absolute left-0 top-0 z-[1] grid h-9 w-9 place-items-center rounded-full border-[5px] border-route bg-white">
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-ink">
            <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z" />
          </svg>
        </span>
        <span className="rail-x draw-x absolute left-4 right-4 top-[calc(50%_-_3px)] h-[6px]" />
        <span className="stop-land absolute right-0 top-0 z-[1] grid h-9 w-9 place-items-center rounded-full border-[5px] border-route bg-white font-display text-[18px] font-bold leading-none text-route">
          1
        </span>
      </div>
    </header>
  )
}
