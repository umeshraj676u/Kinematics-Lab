import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { NAV } from '../data/nav.js'

export default function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[260px_1fr]">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/10 bg-paper/90 px-4 py-3 backdrop-blur md:hidden">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-teal">IB Physics</p>
          <p className="font-serif text-lg font-semibold">Kinematics Lab</p>
        </div>
        <button
          type="button"
          className="rounded-lg border border-ink/15 px-3 py-1.5 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? 'Close' : 'Topics'}
        </button>
      </header>

      <aside
        className={`${open ? 'block' : 'hidden'} border-b border-ink/10 bg-ink text-paper md:block md:min-h-dvh md:border-b-0`}
      >
        <div className="sticky top-0 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300">
            Chapter 1 · Tsokos
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-white">Kinematics</h1>
          <p className="mt-2 text-xs leading-relaxed text-white/60">
            Interactive micro-module for IB Diploma Physics. One chapter, rebuilt for learning — not a textbook dump.
          </p>
          <nav className="mt-6 space-y-1" onClick={() => setOpen(false)}>
            {NAV.map((item, i) => (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-start gap-3 rounded-xl px-3 py-2 text-sm transition ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span className="mt-0.5 w-5 shrink-0 text-[11px] tabular-nums text-teal-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      <main className="grid-bg min-h-dvh">
        <div className="mx-auto max-w-3xl px-4 py-8 md:px-8 md:py-12">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
