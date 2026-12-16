import type { CSSProperties } from 'react'
import { Heading, Phone, StopSection, afterLine } from './line'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

// The trip page in dark mode (store frame 6), with the Lisbon trip's real
// days. Colours are the app's dark set: brighter day colours, navy text on them.
const DAYS = [
  { n: 1, date: 'Thu 15 Apr', stops: 7, ends: '2:26 PM', color: '#FF5C70', tint: '#2E1419' },
  { n: 2, date: 'Fri 16 Apr', stops: 7, ends: '4:30 PM', color: '#4C9AFF' },
  { n: 3, date: 'Sat 17 Apr', stops: 6, ends: '5:19 PM', color: '#2EBD86' },
  { n: 4, date: 'Sun 18 Apr', stops: 7, ends: '1:00 PM', color: '#F2B21F' },
]

function TripPage() {
  return (
    <div className="px-[5.5cqw] pb-[6cqw] pt-[13cqw] text-night-ink" aria-hidden="true">
      <div className="flex items-center justify-between">
        <svg viewBox="0 0 24 24" className="h-[6cqw] w-[6cqw] fill-night-ink">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
        <span className="flex items-center gap-[1.6cqw] rounded-[1cqw] border-[0.4cqw] border-night-ink px-[2cqw] py-[1.2cqw] font-display text-[3.4cqw] font-semibold uppercase leading-none">
          <svg viewBox="0 0 24 24" className="h-[3.6cqw] w-[3.6cqw] fill-night-ink">
            <path d="M16 5l-1.42 1.42-1.59-1.59V16h-1.98V4.83L9.42 6.42 8 5l4-4 4 4zm4 5v11c0 1.1-.9 2-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h3v2H6v11h12V10h-3V8h3a2 2 0 0 1 2 2z" />
          </svg>
          Share
        </span>
      </div>
      <p className="mt-[4cqw] font-display text-[9cqw] font-bold uppercase leading-none">4 Days in Lisbon</p>
      <div className="mt-[2.6cqw] flex items-center justify-between gap-[2cqw]">
        <p className="flex items-center gap-[2cqw] text-[3.4cqw] leading-none text-night-quiet">
          <span className="font-display font-semibold uppercase text-night-action">15–18 April 2027 ›</span>
          24 places
        </p>
        <span className="whitespace-nowrap rounded-[0.8cqw] bg-sky px-[1.6cqw] py-[1.1cqw] font-display text-[2.8cqw] font-bold uppercase leading-none text-ink">
          4 of 4 days in order
        </span>
      </div>
      <p className="mt-[2.4cqw] text-[3.3cqw] text-night-quiet">Alfama, Belém, a Sintra day and Chiado.</p>

      <div className="mt-[4cqw] flex items-center justify-between bg-night-pale px-[3cqw] py-[2.6cqw]">
        <span>
          <span className="block font-display text-[3.8cqw] font-bold uppercase leading-none">To sort</span>
          <span className="mt-[1cqw] block text-[2.9cqw] leading-none text-night-quiet">Nothing waiting</span>
        </span>
        <span className="rounded-[0.8cqw] border-[0.4cqw] border-night-ink px-[2cqw] py-[1.2cqw] font-display text-[2.9cqw] font-semibold uppercase leading-none">
          + Add a place
        </span>
      </div>

      <ul className="mt-[1.5cqw]">
        {DAYS.map((day, i) => {
          const at = 250 + i * 260
          return (
            <li key={day.n} className="px-[3cqw] pb-[4cqw] pt-[3.4cqw]" style={{ background: day.tint }}>
              <div className="flex items-start gap-[2.6cqw]">
                <span
                  className="grid h-[5cqw] w-[5cqw] shrink-0 place-items-center font-display text-[3.6cqw] font-bold leading-none text-night"
                  style={{ background: day.color }}
                >
                  {day.n}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[4.2cqw] font-bold uppercase leading-none">{day.date}</span>
                  <span className="mt-[1.2cqw] block text-[2.9cqw] leading-none text-night-quiet">
                    {day.stops} stops · in order · ends {day.ends}
                  </span>
                </span>
                <span className="text-[4.4cqw] leading-none">→</span>
              </div>
              {/* The day as a line of stops, solid once it is in order. */}
              <div className="relative ml-[7.6cqw] mt-[3cqw] flex h-[3.6cqw] items-center justify-between">
                <span className="day-line absolute inset-x-[1cqw] top-[calc(50%_-_0.45cqw)] h-[0.9cqw]" style={{ ...d(at), background: day.color }} />
                {Array.from({ length: day.stops }, (_, j) => (
                  <span
                    key={j}
                    className="day-dot relative h-[3.6cqw] w-[3.6cqw] rounded-full border-[0.8cqw] bg-night"
                    style={{ ...d(at + 200 + j * 70), borderColor: day.color }}
                  />
                ))}
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-[3cqw] flex items-center gap-[2cqw] px-[3cqw] font-display text-[3.6cqw] font-bold uppercase leading-none text-night-action">
        <span className="h-[4.4cqw] w-[4.4cqw] border-[0.45cqw] border-dashed border-night-action" />
        Add day 5 · Mon 19 Apr
      </p>
      <p className="mt-[4.5cqw] border-[0.5cqw] border-[#4C9BFF] py-[2.8cqw] text-center font-display text-[3.4cqw] font-bold uppercase leading-none text-night-action">
        All days on the map
      </p>
    </div>
  )
}

export default function FourLines() {
  return (
    <StopSection
      id="lines"
      night
      marker={3}
      time="11:27 AM"
      place="Pink Street"
      leg={{ icon: 'bus', text: 'Bus 207 · 8 min' }}
      labelledBy="lines-title"
    >
      <div className={`${afterLine} mt-8 grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,24rem)] lg:gap-16`}>
        <header data-reveal>
          <Heading id="lines-title" className="text-white">
            Four days,
            <br />
            four lines.
          </Heading>
          <p className="mt-7 max-w-lg text-[18px] leading-relaxed text-night-quiet sm:text-[19px]">
            Each day of a trip gets its own colour, on the trip page and on the map. Sort into days spreads your places across them, and
            Optimize puts each one in order.
          </p>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-night-quiet sm:text-[19px]">
            VoyZa follows your phone’s light or dark setting, so planning in the evening is easy on the eyes.
          </p>
        </header>

        <div data-reveal className="mx-auto w-full max-w-[22rem]" style={d(120)}>
          <div role="img" aria-label="VoyZa's trip page in dark mode: 4 Days in Lisbon, all four days in order, each day a line of stops in its own colour.">
            <Phone night>
              <TripPage />
            </Phone>
          </div>
        </div>
      </div>
    </StopSection>
  )
}
