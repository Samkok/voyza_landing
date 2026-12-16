import type { CSSProperties } from 'react'
import { Heading, StopSection, afterLine } from './line'
import StoreBadges from './StoreBadges'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

const RED = '#D7263D'
const INK = '#0F1F33'

// The whole trip as a metro map, after the store set's App Store header art:
// Day 1 is the red loop from the stay, Days 2 to 4 leave the same station.
const R = 130
const C = { x: 200, y: 190 }
const at = (deg: number, r = R) => ({ x: C.x + r * Math.cos((deg * Math.PI) / 180), y: C.y + r * Math.sin((deg * Math.PI) / 180) })
// The loop runs clockwise from the stay (on the right): along the bottom, up the left, across the top.
const LOOP = [0, 45, 90, 135, 180, 225, 270, 315, 360].map((a) => at(a))
const loopPath = 'M' + LOOP.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')
const mid = (a: number, b: number) => {
  const p = at(a)
  const q = at(b)
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }
}
const STOPS = [mid(45, 90), mid(90, 135), mid(135, 180), mid(180, 225), mid(225, 270), mid(270, 315)].map((p, i) => ({
  ...p,
  n: i + 1,
}))

const BRANCHES = [
  { n: 3, name: 'Sintra', color: '#007A53', y0: 176, y1: 92, text: '#fff' },
  { n: 4, name: 'Chiado', color: '#F2A900', y0: 190, y1: 190, text: INK },
  { n: 2, name: 'Belém', color: '#0057B8', y0: 204, y1: 288, text: '#fff' },
]

function TripMap() {
  return (
    <svg viewBox="0 0 760 380" className="h-auto w-full overflow-visible" role="img" aria-label="The whole trip as a metro map: Day 1 is a red loop of six stops from the stay, and Days 2, 3 and 4 leave the same station for Belém, Sintra and Chiado.">
      {/* Days 2 to 4 */}
      {BRANCHES.map((b, i) => {
        const bend = b.y1 - b.y0
        const path = bend === 0 ? `M330 ${b.y0} H736` : `M330 ${b.y0} H392 L${392 + Math.abs(bend)} ${b.y1} H736`
        return (
          <g key={b.n}>
            <path d={path} pathLength={1} className="draw-path" style={{ ...d(1500 + i * 160), '--dur': '1.1s' } as CSSProperties} fill="none" stroke={b.color} strokeWidth="12" strokeLinejoin="round" />
            {[560, 640].map((x, j) => (
              <circle key={x} cx={x} cy={b.y1} r="9" fill="#fff" stroke={b.color} strokeWidth="5" className="pop" style={d(1900 + i * 160 + j * 90)} />
            ))}
            <g className="pop" style={d(2350 + i * 160)}>
              <rect x="722" y={b.y1 - 17} width="34" height="34" fill={b.color} />
              <text x="739" y={b.y1 + 8.5} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="24" fill={b.text}>
                {b.n}
              </text>
            </g>
            <text
              x="712"
              y={b.y1 - 22}
              textAnchor="end"
              fontFamily="var(--font-display)"
              fontWeight="700"
              fontSize="22"
              letterSpacing="1"
              fill={INK}
              className="pop"
              style={d(2350 + i * 160)}
            >
              {b.name.toUpperCase()}
            </text>
          </g>
        )
      })}

      {/* Day 1 */}
      <path d={loopPath} pathLength={1} className="draw-path" style={{ ...d(200), '--dur': '1.3s' } as CSSProperties} fill="none" stroke={RED} strokeWidth="14" strokeLinejoin="round" />
      {STOPS.map((s) => (
        <g key={s.n} className="pop" style={d(380 + s.n * 150)}>
          <circle cx={s.x} cy={s.y} r="18" fill="#fff" stroke={RED} strokeWidth="6" />
          <text x={s.x} y={s.y + 7} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill={RED}>
            {s.n}
          </text>
        </g>
      ))}
      <g className="pop" style={d(1350)}>
        <rect x="146" y="158" width="26" height="26" fill={RED} />
        <text x="159" y="178" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill="#fff">
          1
        </text>
        <text x="180" y="179" fontFamily="var(--font-display)" fontWeight="700" fontSize="24" fill={INK}>
          DAY 1
        </text>
        <rect x="128" y="196" width="144" height="34" fill={RED} />
        <text x="200" y="220" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" letterSpacing="0.6" fill="#fff">
          40 MIN SAVED
        </text>
      </g>

      {/* The stay: where Day 1 starts and ends, and the others leave from */}
      <g className="pop" style={d(100)}>
        <circle cx="330" cy="190" r="27" fill="#fff" stroke={INK} strokeWidth="7" />
        <path
          transform="translate(316 176) scale(1.17)"
          fill={INK}
          d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"
        />
      </g>
    </svg>
  )
}

export default function Download() {
  return (
    <StopSection id="download" last marker="bed" time="2:26 PM" place="Back at Memmo Alfama" labelledBy="download-title">
      <div className={`${afterLine} mt-8 grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-12`}>
        <div data-reveal>
          <Heading id="download-title">
            Your trip,
            <br />
            in order.
          </Heading>
          <p className="mt-7 max-w-md text-[18px] leading-relaxed text-ink-soft sm:text-[19px]">
            Free to download on iPhone and Android. Plan your first day free, no account needed.
          </p>
          <StoreBadges className="mt-9" />
        </div>
        <figure data-reveal className="lg:-mr-4">
          <TripMap />
          <figcaption className="mt-5 font-display text-[15px] font-semibold uppercase tracking-[.06em] text-ink-soft lg:pl-[8%]">
            Day 1 done. <span className="text-ink">Belém, Sintra and Chiado are next.</span>
          </figcaption>
        </figure>
      </div>
    </StopSection>
  )
}
