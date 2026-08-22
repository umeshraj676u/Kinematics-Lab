import { useState } from 'react'
import { TeX } from './ui.jsx'

export function WorkedExample({ id, title, prompt, steps }) {
  const [n, setN] = useState(0)
  const revealed = steps.slice(0, n)

  return (
    <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold">Worked example {id}</p>
      <h3 className="mt-1 font-serif text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{prompt}</p>
      <ol className="mt-4 space-y-3">
        {revealed.map((step, i) => (
          <li key={i} className="rounded-xl bg-paper px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-teal">
              Step {i + 1}: {step.title}
            </p>
            <div className="mt-1 text-sm leading-relaxed">{step.body}</div>
            {step.math && (
              <div className="mt-2 overflow-x-auto">
                <TeX math={step.math} display />
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {n < steps.length ? (
          <button
            type="button"
            onClick={() => setN((v) => v + 1)}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
          >
            {n === 0 ? 'Start solution' : 'Reveal next step'}
          </button>
        ) : (
          <p className="text-sm font-medium text-teal">Solution complete.</p>
        )}
        {n > 0 && (
          <button
            type="button"
            onClick={() => setN(0)}
            className="rounded-full border border-ink/20 px-4 py-2 text-sm"
          >
            Reset
          </button>
        )}
      </div>
    </section>
  )
}
