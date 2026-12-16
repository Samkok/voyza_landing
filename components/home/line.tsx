import type { ReactNode } from 'react'

// Day 1 of the store set's "4 Days in Lisbon" trip, as the app planned it
// (tripflow-flutter marketing/content-assets/store-screenshots-2026-12).
// Each home section is one stop, with the app's own arrival time, and the
// leg to the next stop sits on the line below it.

const ICONS = {
  flag: 'M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z',
  bed: 'M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z',
  walk: 'M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7',
  bus: 'M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z',
}

export type IconName = keyof typeof ICONS

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

export type Marker = number | 'flag' | 'bed'

/** The stop marker on the line, and the stop's time and place beside it. */
export function StopHead({ marker, time, place }: { marker: Marker; time: string; place: string }) {
  return (
    <div className="stop">
      <span className="station" data-station aria-hidden="true">
        {typeof marker === 'number' ? marker : <Icon name={marker} />}
      </span>
      <p className="font-display text-[15px] font-semibold uppercase leading-none tracking-[.05em] text-ink-soft sm:text-[17px] [.on-night_&]:text-night-quiet">
        <span className="text-route [.on-night_&]:text-[#FF6F80]">{time}</span>
        <span aria-hidden="true">&nbsp;&nbsp;·&nbsp;&nbsp;</span>
        {place}
      </p>
    </div>
  )
}

export type Leg = { icon: Extract<IconName, 'walk' | 'bus'>; text: string }

/** The leg to the next stop: its icon on the line, the time beside it. */
export function LegPill({ leg }: { leg: Leg }) {
  return (
    <span className="leg" aria-hidden="true">
      <Icon name={leg.icon} />
      {leg.text}
    </span>
  )
}

/** A piece of the line through a whole section; the first starts at its stop, the last ends at it. */
export function RailSeg({ first, last }: { first?: boolean; last?: boolean }) {
  return <span aria-hidden="true" className={`rail-seg${first ? ' is-first' : ''}${last ? ' is-last' : ''}`} />
}

/** One stop of the page: its piece of the line, the stop row, the content to the right of the line, and the leg on to the next stop. */
export function StopSection({
  id,
  marker,
  time,
  place,
  leg,
  first,
  last,
  night,
  labelledBy,
  className = '',
  children,
}: {
  id: string
  marker: Marker
  time: string
  place: string
  leg?: Leg
  first?: boolean
  last?: boolean
  night?: boolean
  labelledBy?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`stop-section ${night ? 'on-night night-grid text-night-ink' : ''} ${className}`}
    >
      <RailSeg first={first} last={last} />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <StopHead marker={marker} time={time} place={place} />
        {children}
      </div>
      {leg && <LegPill leg={leg} />}
    </section>
  )
}

/** Content that sits right of the line. */
export const afterLine = 'pl-[var(--gut)]'

/** Section heading in the store set's style: condensed capitals over a short blue rule. */
export function Heading({
  id,
  children,
  as: Tag = 'h2',
  className = '',
}: {
  id?: string
  children: ReactNode
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <>
      <Tag
        id={id}
        className={`text-balance font-display font-bold uppercase leading-[.92] tracking-[-.005em] ${
          Tag === 'h1' ? 'text-[clamp(3.4rem,8.6vw,7.4rem)]' : 'text-[clamp(2.5rem,5.4vw,4.4rem)]'
        } ${className}`}
      >
        {children}
      </Tag>
      <span
        aria-hidden="true"
        className={`mt-5 block bg-action [.on-night_&]:bg-[#4C8DF0] ${
          Tag === 'h1' ? 'h-[10px] w-[clamp(5rem,9vw,8.5rem)] sm:mt-7' : 'h-[8px] w-[clamp(4rem,6vw,6rem)] sm:mt-6'
        }`}
      />
    </>
  )
}

/** A phone in the store set's frame: navy bezel, solid offset shadow. Sizes scale with its width. */
export function Phone({
  children,
  night,
  island = true,
  className = '',
}: {
  children: ReactNode
  night?: boolean
  island?: boolean
  className?: string
}) {
  return (
    <div className={`relative [container-type:inline-size] ${className}`}>
      <div
        aria-hidden="true"
        className={`absolute inset-0 translate-x-[4cqw] translate-y-[4cqw] rounded-[15.5cqw] ${night ? 'bg-[#16263A]' : 'bg-pale-strong'}`}
      />
      <div className={`relative rounded-[15.5cqw] p-[2.8cqw] ${night ? 'bg-night-bezel' : 'bg-ink'}`}>
        <div className={`relative overflow-hidden rounded-[12.7cqw] ${night ? 'bg-night' : 'bg-white'}`}>
          {children}
          {island && (
            <span aria-hidden="true" className="absolute left-1/2 top-[2.4cqw] h-[8cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-black" />
          )}
        </div>
      </div>
    </div>
  )
}
