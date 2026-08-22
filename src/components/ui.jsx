import katex from 'katex'

export function TeX({ math, display = false, className = '' }) {
  const html = katex.renderToString(math, {
    displayMode: display,
    throwOnError: false,
    output: 'html',
  })
  const Tag = display ? 'div' : 'span'
  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export function FormulaCard({ title, children, math }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      {title && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-teal">
          {title}
        </p>
      )}
      {math && (
        <div className="overflow-x-auto rounded-xl bg-paper-2/70 px-3 py-3 text-center">
          <TeX math={math} display />
        </div>
      )}
      {children && <div className="mt-3 text-sm leading-relaxed text-ink/80">{children}</div>}
    </div>
  )
}

const CALLOUT = {
  definition: {
    label: 'Definition',
    bar: 'bg-teal',
    bg: 'bg-teal/8',
  },
  exam: {
    label: 'IB exam tip',
    bar: 'bg-gold',
    bg: 'bg-amber-50',
  },
  myth: {
    label: 'Common misconception',
    bar: 'bg-rose-600',
    bg: 'bg-rose-50',
  },
  key: {
    label: 'Key idea',
    bar: 'bg-ink',
    bg: 'bg-ink/5',
  },
}

export function Callout({ type = 'key', children }) {
  const c = CALLOUT[type]
  return (
    <aside className={`relative overflow-hidden rounded-2xl ${c.bg} p-4 pl-5`}>
      <span className={`absolute inset-y-0 left-0 w-1.5 ${c.bar}`} />
      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-ink/60">{c.label}</p>
      <div className="text-sm leading-relaxed">{children}</div>
    </aside>
  )
}

export function Card({ title, children }) {
  return (
    <article className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
      {title && <h3 className="mb-2 font-serif text-lg font-semibold">{title}</h3>}
      <div className="space-y-3 text-sm leading-relaxed text-ink/85">{children}</div>
    </article>
  )
}

export function PageHeader({ kicker, title, lead }) {
  return (
    <header className="mb-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{kicker}</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
      {lead && <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">{lead}</p>}
    </header>
  )
}

export function Slider({ label, value, min, max, step, unit, onChange }) {
  return (
    <label className="block">
      <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-teal">
          {typeof value === 'number' && !Number.isInteger(step)
            ? value.toFixed(1)
            : value}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-paper-2 accent-teal"
      />
    </label>
  )
}
