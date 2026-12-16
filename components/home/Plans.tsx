import type { CSSProperties } from 'react'
import { Heading, StopSection, afterLine } from './line'

// No prices: the app reads them live from the stores, so the site never states them.
const FREE = [
  'Create trips and add up to 5 places',
  'Optimize routes and see opening hours on the map',
  'Share trips, and plan together with a free account',
  'Join trips friends share with you, and copy one',
  'Preview an Auto-plan for your days',
]

const PRO = ['Add as many places as you need', 'Apply Auto-plan across the whole trip', 'Copy more than one shared trip']

function Card({ pro, kicker, title, items, foot, delay }: {
  pro?: boolean
  kicker: string
  title: string
  items: string[]
  foot: string
  delay: number
}) {
  return (
    <article
      data-reveal
      style={{ '--d': `${delay}ms` } as CSSProperties}
      className={`relative flex flex-col rounded-key border-2 ${
        pro ? 'border-ink bg-ink text-white' : 'border-ink bg-white text-ink'
      } shadow-[10px_10px_0_#D5E7FA]`}
    >
      <div className="flex-1 p-7 sm:p-9">
        <p
          className={`inline-block font-display text-[15px] font-bold uppercase leading-none tracking-[.07em] ${
            pro ? 'rounded-[3px] bg-sky px-2 py-1.5 text-ink' : 'text-action-ink'
          }`}
        >
          {kicker}
        </p>
        <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold uppercase leading-[.95]">{title}</h3>
        <ul className="mt-7 space-y-3.5">
          {items.map((item) => (
            <li key={item} className={`flex gap-3 text-[16.5px] leading-snug ${pro ? 'text-night-ink' : 'text-ink-soft'}`}>
              <span aria-hidden="true" className={`mt-px grid h-5 w-5 shrink-0 place-items-center rounded-[3px] ${pro ? 'bg-sky' : 'bg-action'}`}>
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke={pro ? '#0F1F33' : '#fff'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p
        className={`border-t-2 px-7 py-3.5 font-display text-[14px] font-semibold uppercase tracking-[.08em] sm:px-9 ${
          pro ? 'border-night-rule text-night-quiet' : 'border-ink bg-pale text-ink-soft'
        }`}
      >
        {foot}
      </p>
    </article>
  )
}

export default function Plans() {
  return (
    <StopSection id="plans" marker={6} time="2:02 PM" place="Miradouro de Santa Luzia" leg={{ icon: 'walk', text: '4 min' }} labelledBy="plans-title">
      <div className={afterLine}>
        <header data-reveal className="mt-8 max-w-3xl">
          <Heading id="plans-title">
            Free to start.
            <br />
            Pro to add your places.
          </Heading>
        </header>
        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          <Card kicker="Free" title="Try it, share it, plan together" items={FREE} foot="No account needed" delay={0} />
          <Card pro kicker="VoyZa Pro" title="Add every place on your list" items={PRO} foot="Week · month · year · lifetime" delay={140} />
        </div>
        <p data-reveal className="mt-10 max-w-3xl text-[15.5px] leading-relaxed text-ink-soft">
          VoyZa Pro comes as a weekly Trip Pass, monthly, yearly, or a one-time Lifetime purchase. The yearly plan starts with a 7-day free
          trial where the store offers it, and prices are shown in the app before you confirm.
        </p>
      </div>
    </StopSection>
  )
}
