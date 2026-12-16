import type { CSSProperties } from 'react'
import { POSITIONING } from '../site'
import { Heading, LegPill, Phone, RailSeg, StopHead, afterLine } from './line'
import StoreBadges from './StoreBadges'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** The app's Optimize result for Day 1 (store frame 2): the same places, before and after. */
function ResultCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-key border-2 border-ink bg-white p-4 shadow-[0_22px_50px_-18px_rgba(15,31,51,.45)] sm:p-5 ${className}`}
      role="img"
      aria-label="Optimize result for Day 1: your order took 1 hour 35 minutes over 8.2 km; the new route takes 55 minutes over 4.3 km."
    >
      <div aria-hidden="true">
        <p className="flex items-center gap-2 font-display text-[18px] font-bold uppercase leading-none text-ink sm:text-[20px]">
          <span className="grid h-[22px] w-[22px] place-items-center bg-day-1 text-[14px] text-white">1</span>
          New route
        </p>
        <div className="mt-4 space-y-3">
          {[
            { label: 'Your order', meta: '8.2 km · ends 3:06 PM', value: '1 h 35', width: '100%', bar: 'bg-line', at: 700 },
            { label: 'New route', meta: '4.3 km · ends 2:26 PM', value: '55 min', width: '58%', bar: 'bg-day-1', at: 1300 },
          ].map((r) => (
            <div key={r.label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-[12px] font-semibold uppercase tracking-[.05em] text-ink sm:text-[13px]">{r.label}</span>
                <span className="text-[11px] text-ink-soft sm:text-[12px]">{r.meta}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2.5">
                <span className="relative block h-[12px] flex-1">
                  <span className={`bar-grow absolute inset-y-0 left-0 ${r.bar}`} style={{ ...d(r.at), width: r.width }} />
                </span>
                <span className="fade-in w-[3.4rem] shrink-0 font-display text-[17px] font-bold leading-none text-ink sm:text-[19px]" style={d(r.at + 500)}>
                  {r.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section id="top" className="stop-section overflow-hidden">
      <RailSeg first />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
        <div>
          <div className="rise" style={d(40)}>
            <StopHead marker="flag" time="9:00 AM" place="Memmo Alfama" />
          </div>
          <div className={afterLine}>
            <div className="rise mt-7 sm:mt-9" style={d(120)}>
              <Heading as="h1">
                Your day,
                <br />
                in order.
              </Heading>
            </div>
            <p className="rise mt-7 max-w-[33rem] text-[19px] font-medium leading-relaxed text-ink-soft sm:text-[21px]" style={d(220)}>
              {POSITIONING} Add the places, tap Optimize, and go.
            </p>
            <StoreBadges className="rise mt-9" style={d(320)} />
            <div className="rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-5" style={d(420)}>
              <a
                href="/how-it-works#demo"
                className="font-display text-[16px] font-semibold uppercase tracking-[.05em] text-action-ink underline decoration-2 underline-offset-[6px] transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-action"
              >
                Watch the 20-second demo <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://www.producthunt.com/products/voyza?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-voyza"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  alt="VoyZa - Multi-stop route planning made simple | Product Hunt"
                  width={250}
                  height={54}
                  className="h-11 w-auto"
                  src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1085800&theme=light&t=1772102872849"
                />
              </a>
            </div>
            <p className="rise mt-8 font-display text-[14px] font-semibold uppercase tracking-[.08em] text-ink-mute" style={d(480)}>
              Trip route planner · iPhone &amp; Android · Free to download
            </p>
          </div>
        </div>

        {/* Store frames 1 and 2: Day 1 on the map, the result card, and the time it saved. */}
        <div className={`${afterLine} lg:pl-0`}>
          <div className="relative mx-auto w-[min(100%,24rem)] pb-4 lg:mr-0 lg:w-[22.5rem] xl:mr-6">
            <Phone className="rise mx-auto w-[78%] sm:w-[72%] lg:w-[82%]">
              <img
                src="/brand/app/day1-map.webp"
                width={660}
                height={1434}
                alt="VoyZa's map tab on Day 1 of a Lisbon trip: seven numbered stops joined by the walking route, with the day's stops along the bottom."
                className="block h-auto w-full"
                fetchPriority="high"
              />
            </Phone>
            <div className="rise absolute bottom-[3%] left-0 w-[88%] max-w-[19rem] sm:w-[78%] lg:-left-[18%]" style={d(450)}>
              <ResultCard />
            </div>
            <span
              className="chip-slap absolute right-0 top-[30%] whitespace-nowrap rounded-key border-2 border-ink bg-day-1 px-3 py-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold uppercase leading-none tracking-[.03em] text-white shadow-[0_16px_34px_-12px_rgba(15,31,51,.5)] lg:-right-[6%]"
              style={d(2050)}
            >
              40 min saved
            </span>
          </div>
        </div>
      </div>
      <LegPill leg={{ icon: 'walk', text: '11 min' }} />
    </section>
  )
}
