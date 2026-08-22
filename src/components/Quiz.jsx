import { useMemo, useState } from 'react'
import { TeX } from './ui.jsx'

export default function Quiz({ questions }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = useMemo(() => {
    if (!submitted) return null
    return questions.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0)
  }, [submitted, answers, questions])

  return (
    <div className="space-y-5">
      {questions.map((q, i) => {
        const chosen = answers[i]
        const show = submitted
        return (
          <fieldset key={q.id} className="rounded-2xl border border-ink/10 bg-white p-5">
            <legend className="font-serif text-lg font-semibold">
              {i + 1}. {q.prompt}
            </legend>
            {q.math && (
              <div className="mt-2">
                <TeX math={q.math} display />
              </div>
            )}
            <div className="mt-3 space-y-2">
              {q.options.map((opt, j) => {
                const isCorrect = j === q.correct
                const isChosen = chosen === j
                let extra = 'border-ink/15 bg-paper/50'
                if (show && isCorrect) extra = 'border-teal bg-teal/10'
                else if (show && isChosen && !isCorrect) extra = 'border-rose-400 bg-rose-50'
                return (
                  <label
                    key={j}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2 text-sm ${extra}`}
                  >
                    <input
                      type="radio"
                      name={`q-${i}`}
                      className="mt-1 accent-teal"
                      checked={chosen === j}
                      disabled={submitted}
                      onChange={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    />
                    <span>{opt}</span>
                  </label>
                )
              })}
            </div>
            {show && (
              <p className="mt-3 rounded-xl bg-ink/5 px-3 py-2 text-sm leading-relaxed">
                <strong>{chosen === q.correct ? 'Correct. ' : 'Not quite. '}</strong>
                {q.explain}
              </p>
            )}
          </fieldset>
        )
      })}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white"
        >
          Check answers
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswers({})
            setSubmitted(false)
          }}
          className="rounded-full border border-ink/20 px-5 py-2.5 text-sm"
        >
          Try again
        </button>
        {score !== null && (
          <p className="text-sm font-semibold text-teal">
            Score: {score} / {questions.length}
          </p>
        )}
      </div>
    </div>
  )
}
