import type { CSSProperties, ReactNode } from 'react'
import { Heading, StopSection, afterLine } from './line'

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

const NOTES: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: 'Opening hours, checked',
    body: 'A stop that would be closed when you get there is flagged before you set off, with a one-tap fix: move it to another day.',
    icon: icon(
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>,
    ),
  },
  {
    title: 'Every stop on the clock',
    body: 'Each stop gets an arrival and a leaving time from how long you stay, so you know when the day ends.',
    icon: icon(<path d="M5 4v16M5 7h9l-1.5 3L14 13H5" />),
  },
  {
    title: 'Walk, bus or metro',
    body: 'Every leg between stops shows how to get there on foot or by transit, with the line, the stops and, where Google has it, the fare.',
    icon: icon(
      <>
        <rect x="6" y="3.5" width="12" height="13" rx="3" />
        <path d="M6 10h12M9 20l-1.5 1.5M15 20l1.5 1.5M9 13.5h.01M15 13.5h.01" />
      </>,
    ),
  },
  {
    title: 'Hold a stop in place',
    body: 'Booked a table? Hold that stop first, last or at a time, and Optimize fits the rest of the day around it.',
    icon: icon(<path d="M9 4h6l-1 6 3 3H7l3-3-1-6zM12 13v7" />),
  },
  {
    title: 'Know when you’ve arrived',
    body: 'Set an arrival radius and VoyZa asks whether to mark a place done the moment you reach it.',
    icon: icon(
      <>
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="12" cy="12" r="8.5" strokeDasharray="2.6 2.6" />
      </>,
    ),
  },
  {
    title: 'Missed a place?',
    body: 'Move it to today or tomorrow in one tap, or let VoyZa carry missed places forward each morning.',
    icon: icon(<path d="M4 12h13m-4-4 4 4-4 4M20 6v12" />),
  },
]

/** The place sheet for stop 5 (store frame 5): its hours that day, and when you will be there. */
function PlaceCard() {
  return (
    <div className="rounded-key border-2 border-ink bg-white p-5 shadow-[0_22px_50px_-24px_rgba(15,31,51,.45)]">
      <p className="flex items-center gap-3 font-display text-[22px] font-bold uppercase leading-none text-ink">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-[3px] border-day-1 text-[17px] text-day-1">5</span>
        Castelo de São Jorge
      </p>
      <p className="ml-11 mt-1.5 text-[14px] text-ink-soft">Culture · Day 1, stop 5</p>
      <dl className="mt-4 divide-y divide-line border-y border-line text-[15px]">
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-ink-soft">Open Thu</dt>
          <dd className="font-semibold text-ink">09:00 – 18:00</dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-ink-soft">You arrive</dt>
          <dd className="font-semibold text-ink">12:43 PM · leave 1:58 PM</dd>
        </div>
      </dl>
    </div>
  )
}

/** The warning on Day 4's Optimize result (store frame 4). */
function ClosedWarning() {
  return (
    <div className="rounded-key border-2 border-day-1 bg-white p-5 shadow-[0_22px_50px_-24px_rgba(15,31,51,.45)]">
      <p className="flex items-start gap-2.5 text-[16px] font-semibold leading-snug text-day-1">
        <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5.5M12 16h.01" strokeLinecap="round" />
        </svg>
        Carmo Convent is closed that day
      </p>
      <p className="ml-[1.875rem] mt-1 text-[14px] text-ink-soft">Move it to another day.</p>
      <p className="mt-4 rounded-key border-2 border-ink py-2.5 text-center font-display text-[15px] font-bold uppercase tracking-[.04em] text-ink">
        Move to next day
      </p>
    </div>
  )
}

export default function OnTheDay() {
  return (
    <StopSection id="on-the-day" marker={4} time="12:07 PM" place="Sé de Lisboa" leg={{ icon: 'walk', text: '10 min' }} labelledBy="day-title">
      <div className={`${afterLine} mt-8 grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <Heading id="day-title">No closed doors.</Heading>
          <p className="mt-7 max-w-md text-[18px] leading-relaxed text-ink-soft sm:text-[19px]">
            VoyZa checks every stop against its opening hours before you go, then follows along on the day: it notices when you arrive and
            keeps the places you missed.
          </p>
          <div className="mt-10 grid max-w-md gap-5" role="img" aria-label="A place sheet showing Castelo de São Jorge open 09:00 to 18:00, with your arrival at 12:43 PM; and a warning that Carmo Convent is closed that day, with a button to move it to the next day.">
            <div aria-hidden="true" className="grid gap-5">
              <PlaceCard />
              <div className="sm:ml-10">
                <ClosedWarning />
              </div>
            </div>
          </div>
        </div>

        <ul className="border-t border-line">
          {NOTES.map((n, i) => (
            <li
              key={n.title}
              data-reveal
              style={{ '--d': `${(i % 2) * 90}ms` } as CSSProperties}
              className="grid grid-cols-[2.75rem_1fr] gap-x-5 border-b border-line py-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-key bg-pale text-action-ink">{n.icon}</span>
              <div>
                <h3 className="font-display text-[23px] font-bold uppercase leading-none text-ink">{n.title}</h3>
                <p className="mt-2.5 text-[16.5px] leading-relaxed text-ink-soft">{n.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </StopSection>
  )
}
