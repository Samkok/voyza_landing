import type { CSSProperties } from 'react'
import { Heading, StopSection, afterLine } from './line'

// The four stations a trip moves through on its card in the app (Places,
// Days, Order, Ready), with the states the store set's Lisbon trip shows.
const STATIONS = [
  {
    label: 'Places',
    state: '24 added',
    title: 'Add the places',
    body: 'Search by name, look nearby, or paste a link. Each place lands on a day, or in To sort until you decide.',
  },
  {
    label: 'Days',
    state: 'All sorted',
    title: 'Sort into days',
    body: 'Auto-plan proposes which places go on which day, balanced by city. Previewing the plan is free; applying it comes with VoyZa Pro.',
  },
  {
    label: 'Order',
    state: 'All days',
    title: 'Tap Optimize',
    body: 'VoyZa finds the order with the least travel on real streets, then shows the day before and after: time, distance and when it ends.',
  },
  {
    label: 'Ready',
    state: 'Ready',
    title: 'Go',
    body: 'Every stop gets an arrival time, and Directions hands each one to Google Maps or Apple Maps.',
  },
]

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="dial-check h-[55%] w-[55%]" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export default function Steps() {
  return (
    <StopSection id="how" marker={1} time="9:41 AM" place="Praça do Comércio" leg={{ icon: 'walk', text: '12 min' }} labelledBy="how-title">
      <div className={afterLine}>
        <header data-reveal className="mt-8 max-w-3xl">
          <Heading id="how-title">From a list of places to a day you can walk.</Heading>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-ink-soft sm:text-[19px]">
            Every trip moves through the same four stations, and its card in the app shows which one is next.
          </p>
        </header>

        <ol data-reveal className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STATIONS.map((s, i) => (
            <li key={s.label} className="relative grid grid-cols-[3.25rem_1fr] gap-x-5 lg:block" style={{ '--d': `${i * 260}ms` } as CSSProperties}>
              {i < STATIONS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="dial-link absolute left-[3.25rem] right-[-2rem] top-[calc(1.625rem-2px)] hidden h-[4px] bg-action lg:block"
                />
              )}
              <span aria-hidden="true" className="dial-ring relative grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full border-[3px]">
                <Check />
              </span>
              <div className="lg:mt-5">
                <p className="font-display text-[15px] font-bold uppercase leading-none tracking-[.07em] text-action-ink">
                  {s.label}
                  <span className="ml-2 font-body text-[13px] font-medium normal-case tracking-normal text-ink-mute">{s.state}</span>
                </p>
                <h3 className="mt-3 font-display text-[26px] font-bold uppercase leading-none text-ink lg:text-[28px]">{s.title}</h3>
                <p className="mt-3 text-[16.5px] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </StopSection>
  )
}
