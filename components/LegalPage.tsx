import type { ReactNode } from 'react'
import { PageFrame, PageHeader } from './PageFrame'

// Legal typography: the guides' Lines style, a size smaller and denser for long reading.
export const legal = {
  h2: 'mt-14 mb-4 text-balance font-display text-[clamp(1.8rem,3.2vw,2.3rem)] font-bold uppercase leading-[1] text-ink',
  h3: 'mt-7 mb-2.5 font-body text-[19px] font-semibold text-ink',
  p: 'text-[17px] leading-[1.72] text-ink-soft',
  ul: "space-y-2.5 text-[17px] leading-[1.72] text-ink-soft [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0.5 [&>li]:before:top-[.62em] [&>li]:before:h-[10px] [&>li]:before:w-[10px] [&>li]:before:rounded-full [&>li]:before:border-[3px] [&>li]:before:border-route [&>li]:before:content-['']",
  strong: 'font-semibold text-ink',
  a: 'break-words rounded-sm font-medium text-action-ink underline decoration-2 underline-offset-4 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-action',
  // A boxed set of contact details at the end of a document.
  card: 'mt-4 rounded-key border-2 border-ink bg-white px-6 py-6 shadow-[8px_8px_0_#D5E7FA] sm:px-8',
  label: 'mb-1 font-display text-[14px] font-bold uppercase tracking-[.07em] text-action-ink',
  value: 'text-[17px] leading-relaxed text-ink',
  tableWrap: 'my-6 overflow-x-auto rounded-key border-2 border-ink bg-white',
  table: 'min-w-full text-[15px] leading-relaxed text-ink-soft',
  thead: 'bg-pale',
  th: 'px-4 py-3 text-left align-top font-display text-[14px] font-bold uppercase tracking-[.05em] text-ink',
  td: 'border-t border-line px-4 py-3 align-top',
  code: 'rounded bg-pale px-1 py-0.5 font-mono text-[0.82em] text-ink',
}

export default function LegalPage({ title, meta, children }: { title: string; meta: ReactNode; children: ReactNode }) {
  return (
    <PageFrame>
      <article className="mx-auto max-w-[50rem] px-5 pb-28 pt-28 sm:px-8 sm:pt-36">
        <PageHeader kicker="Legal" title={title} meta={meta} />
        <div className="mt-10 space-y-6">{children}</div>
      </article>
    </PageFrame>
  )
}
