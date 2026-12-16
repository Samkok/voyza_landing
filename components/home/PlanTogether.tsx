import type { CSSProperties, ReactNode } from 'react'
import { Heading, Phone, StopSection, afterLine } from './line'

// Day 1 of the Lisbon trip on two buddies' phones. Pink Street is added on
// Maya's phone and appears on Kenji's. Names and kinds are the store set's.
function Stop({ mark, name, meta }: { mark: ReactNode; name: string; meta: string }) {
  return (
    <div className="relative flex items-center gap-[4cqw] py-[2.6cqw]">
      <span className="relative z-[1] grid h-[8.5cqw] w-[8.5cqw] shrink-0 place-items-center rounded-full border-[1.6cqw] border-day-1 bg-white font-display text-[4.4cqw] font-bold leading-none text-day-1">
        {mark}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-[5.2cqw] font-bold uppercase leading-none text-ink">{name}</span>
        <span className="mt-[1.2cqw] block truncate text-[3.9cqw] leading-none text-ink-soft">{meta}</span>
      </span>
    </div>
  )
}

function Screen({ lag, adding }: { lag: number; adding?: boolean }) {
  return (
    <div className="flex aspect-[9/17] flex-col pt-[13cqw]">
      <div className="mx-[4cqw] flex items-center gap-[2.4cqw] bg-day-t1 px-[3cqw] py-[3cqw]">
        <span className="grid h-[6.5cqw] w-[6.5cqw] place-items-center bg-day-1 font-display text-[4.4cqw] font-bold leading-none text-white">1</span>
        <span className="font-display text-[5.2cqw] font-bold uppercase leading-none text-ink">Day 1 · Thursday</span>
      </div>
      <div className="relative mx-[5cqw] mt-[2cqw]">
        <span aria-hidden="true" className="absolute bottom-[6cqw] left-[3.75cqw] top-[6cqw] w-[1cqw] bg-day-1" />
        <Stop
          mark={
            <svg viewBox="0 0 24 24" className="h-[4.6cqw] w-[4.6cqw] fill-ink">
              <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z" />
            </svg>
          }
          name="Memmo Alfama"
          meta="Stay"
        />
        <Stop mark="1" name="Praça do Comércio" meta="Sights · 30 min" />
        <Stop mark="2" name="Time Out Market" meta="Food & drink · 1 h" />
        <div className="sync-row" style={{ '--d': `${lag}ms` } as CSSProperties}>
          <div>
            <Stop mark="3" name="Pink Street" meta="Sights · 15 min" />
          </div>
        </div>
      </div>
      <div className="relative mx-[4cqw] mt-[3cqw] flex items-center justify-center rounded-[1cqw] border-[0.6cqw] border-ink py-[3cqw] font-display text-[4.4cqw] font-bold uppercase leading-none text-ink">
        + Add a place
        {adding && <span aria-hidden="true" className="sync-tap absolute h-[11cqw] w-[11cqw] rounded-full bg-action/25 ring-2 ring-action/70" />}
      </div>
      <div className="mx-[4cqw] mt-[4cqw] flex items-center gap-[2.4cqw] bg-day-t2 px-[3cqw] py-[3cqw]">
        <span className="grid h-[6.5cqw] w-[6.5cqw] place-items-center bg-day-2 font-display text-[4.4cqw] font-bold leading-none text-white">2</span>
        <span className="font-display text-[5.2cqw] font-bold uppercase leading-none text-ink">Day 2 · Friday</span>
        <span className="ml-auto text-[3.6cqw] leading-none text-ink-soft">7 stops</span>
      </div>
      {/* The app's tab bar */}
      <div className="mt-auto flex justify-around border-t-[0.4cqw] border-line pb-[5cqw] pt-[3cqw] font-display text-[3.4cqw] font-bold uppercase leading-none text-ink-soft">
        <span>Trips</span>
        <span className="text-action-ink">Map</span>
        <span>You</span>
      </div>
    </div>
  )
}

const SHARE = [
  {
    title: 'Send a copy',
    body: 'A link, code or QR. They get their own copy to change.',
    d: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  },
  {
    title: 'Export',
    body: 'A PDF, a spreadsheet or a route card for each day.',
    d: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  },
]

export default function PlanTogether() {
  return (
    <StopSection id="together" marker={5} time="12:43 PM" place="Castelo de São Jorge" leg={{ icon: 'walk', text: '4 min' }} labelledBy="together-title">
      <div className={`${afterLine} mt-8 grid items-center gap-16 lg:grid-cols-2`}>
        <div data-reveal>
          <Heading id="together-title">Plan it together.</Heading>
          <p className="mt-7 max-w-lg text-[18px] leading-relaxed text-ink-soft sm:text-[19px]">
            Invite friends by email as editors or viewers. Everyone sees the same plan, and changes appear on every phone as they happen.
          </p>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-ink-soft sm:text-[19px]">
            Planning together is free. Each person needs a free account and can add 5 places free; more places need VoyZa Pro.
          </p>
          <p className="mt-10 font-display text-[15px] font-bold uppercase tracking-[.07em] text-action-ink">Or share it</p>
          <ul className="mt-3 max-w-lg space-y-3">
            {SHARE.map((s) => (
              <li key={s.title} className="flex items-center gap-4 rounded-key border-2 border-ink bg-white px-4 py-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-key bg-pale">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-action-ink" aria-hidden="true">
                    <path d={s.d} />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[19px] font-bold uppercase leading-none text-ink">{s.title}</span>
                  <span className="mt-1.5 block text-[15px] leading-snug text-ink-soft">{s.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal style={{ '--d': '150ms' } as CSSProperties}>
          <div
            className="mx-auto grid max-w-[30rem] grid-cols-2 gap-5 sm:gap-8"
            role="img"
            aria-label="Two phones showing Day 1 of the same trip. A place added on Maya's phone appears on Kenji's a moment later."
          >
            {[
              { who: 'Maya · editor', lag: 0, adding: true },
              { who: 'Kenji · editor', lag: 450 },
            ].map((p) => (
              <figure key={p.who} aria-hidden="true">
                <Phone>
                  <Screen lag={p.lag} adding={p.adding} />
                </Phone>
                <figcaption className="mt-5 text-center font-display text-[14px] font-semibold uppercase tracking-[.07em] text-ink-soft">{p.who}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center font-display text-[15px] font-semibold uppercase tracking-[.06em] text-route">
            Added on Maya’s phone, there on Kenji’s
          </p>
        </div>
      </div>
    </StopSection>
  )
}
