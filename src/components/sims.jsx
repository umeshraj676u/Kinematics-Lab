import { useMemo, useState } from 'react'
import { Slider, TeX } from './ui.jsx'

export function DisplacementSim() {
  const [start, setStart] = useState(-4)
  const [turn, setTurn] = useState(16)
  const [end, setEnd] = useState(4)

  const stats = useMemo(() => {
    const displacement = end - start
    const distance = Math.abs(turn - start) + Math.abs(end - turn)
    return { displacement, distance }
  }, [start, turn, end])

  const toX = (s) => 20 + ((s + 20) / 40) * 360

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      <h3 className="font-serif text-lg font-semibold">Number-line explorer</h3>
      <p className="mt-1 text-sm text-ink/70">
        Drag the path: start → turning point → finish. Displacement is the shortcut; distance is the walk.
      </p>
      <svg viewBox="0 0 400 90" className="mt-4 w-full" role="img" aria-label="Position number line">
        <line x1="20" y1="50" x2="380" y2="50" stroke="#0f2744" strokeWidth="2" />
        {[-20, -10, 0, 10, 20].map((tick) => (
          <g key={tick}>
            <line x1={toX(tick)} y1="44" x2={toX(tick)} y2="56" stroke="#0f2744" />
            <text x={toX(tick)} y="78" textAnchor="middle" fontSize="11" fill="#0f2744">
              {tick} m
            </text>
          </g>
        ))}
        <polyline
          fill="none"
          stroke="#0f766e"
          strokeWidth="3"
          points={`${toX(start)},28 ${toX(turn)},28 ${toX(end)},28`}
        />
        <circle cx={toX(start)} cy="28" r="6" fill="#b45309" />
        <circle cx={toX(turn)} cy="28" r="5" fill="#0f766e" />
        <circle cx={toX(end)} cy="28" r="6" fill="#0f2744" />
      </svg>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Slider label="Start" value={start} min={-20} max={20} step={1} unit="m" onChange={setStart} />
        <Slider label="Turn" value={turn} min={-20} max={20} step={1} unit="m" onChange={setTurn} />
        <Slider label="Finish" value={end} min={-20} max={20} step={1} unit="m" onChange={setEnd} />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-paper p-3 text-sm">
          Displacement <TeX math="\Delta s = s_f - s_i" />
          <p className="mt-1 font-semibold tabular-nums">
            {stats.displacement.toFixed(0)} m {stats.displacement >= 0 ? '(towards +s)' : '(towards −s)'}
          </p>
        </div>
        <div className="rounded-xl bg-paper p-3 text-sm">
          Path length (distance)
          <p className="mt-1 font-semibold tabular-nums">{stats.distance.toFixed(0)} m (always ≥ 0)</p>
        </div>
      </div>
    </div>
  )
}

export function SuvatSim() {
  const [u, setU] = useState(8)
  const [a, setA] = useState(2)
  const [t, setT] = useState(5)

  const v = u + a * t
  const s = u * t + 0.5 * a * t * t
  const pts = Array.from({ length: 41 }, (_, i) => {
    const ti = (t * i) / 40
    const si = u * ti + 0.5 * a * ti * ti
    return { ti, si, vi: u + a * ti }
  })
  const sMax = Math.max(...pts.map((p) => p.si), 1)
  const sMin = Math.min(...pts.map((p) => p.si), 0)
  const vMax = Math.max(...pts.map((p) => p.vi), 1)
  const vMin = Math.min(...pts.map((p) => p.vi), 0)
  const mapS = (val) => 110 - ((val - sMin) / (sMax - sMin || 1)) * 90
  const mapV = (val) => 110 - ((val - vMin) / (vMax - vMin || 1)) * 90
  const mapT = (ti) => 20 + (ti / (t || 1)) * 220

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      <h3 className="font-serif text-lg font-semibold">Constant-acceleration lab</h3>
      <p className="mt-1 text-sm text-ink/70">
        Live SUVAT from sliders. Graphs assume <TeX math="s_i = 0" /> and constant <TeX math="a" />.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Slider label="Initial velocity u" value={u} min={-15} max={20} step={0.5} unit="m s⁻¹" onChange={setU} />
        <Slider label="Acceleration a" value={a} min={-8} max={8} step={0.5} unit="m s⁻²" onChange={setA} />
        <Slider label="Time t" value={t} min={1} max={12} step={0.5} unit="s" onChange={setT} />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-paper p-3 text-sm">
          <TeX math="v = u + at" />
          <p className="mt-1 font-semibold tabular-nums">{v.toFixed(2)} m s⁻¹</p>
        </div>
        <div className="rounded-xl bg-paper p-3 text-sm">
          <TeX math="s = ut + \tfrac12 at^2" />
          <p className="mt-1 font-semibold tabular-nums">{s.toFixed(2)} m</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Graph title="s–t" path={pts.map((p) => `${mapT(p.ti)},${mapS(p.si)}`).join(' ')} />
        <Graph title="v–t" path={pts.map((p) => `${mapT(p.ti)},${mapV(p.vi)}`).join(' ')} />
      </div>
    </div>
  )
}

function Graph({ title, path }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink/50">{title}</p>
      <svg viewBox="0 0 260 130" className="w-full rounded-xl bg-paper">
        <line x1="20" y1="110" x2="250" y2="110" stroke="#0f2744" strokeOpacity="0.4" />
        <line x1="20" y1="20" x2="20" y2="110" stroke="#0f2744" strokeOpacity="0.4" />
        <polyline fill="none" stroke="#0f766e" strokeWidth="2.5" points={path} />
      </svg>
    </div>
  )
}

export function GraphsPlayground() {
  const [mode, setMode] = useState('accel')
  const T = 8
  const samples = 80
  const data = Array.from({ length: samples + 1 }, (_, i) => {
    const t = (T * i) / samples
    let a
    let v
    let s
    if (mode === 'uniform') {
      a = 0
      v = 4
      s = 4 * t
    } else if (mode === 'accel') {
      a = 2
      v = 2 * t
      s = t * t
    } else {
      a = t < 4 ? 3 : -3
      v = t < 4 ? 3 * t : 12 - 3 * (t - 4)
      s = t < 4 ? 1.5 * t * t : 24 + 12 * (t - 4) - 1.5 * (t - 4) ** 2
    }
    return { t, a, v, s }
  })

  const scale = (arr, key) => {
    const vals = arr.map((d) => d[key])
    const min = Math.min(...vals, 0)
    const max = Math.max(...vals, 1)
    return (val) => 88 - ((val - min) / (max - min || 1)) * 70
  }
  const x = (t) => 18 + (t / T) * 200
  const ys = scale(data, 's')
  const yv = scale(data, 'v')
  const ya = scale(data, 'a')

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      <h3 className="font-serif text-lg font-semibold">Linked s–t, v–t, a–t</h3>
      <p className="mt-1 text-sm text-ink/70">
        Gradient of s–t is v; gradient of v–t is a; area under v–t is Δs. Switch the motion and watch all three graphs
        stay consistent.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          ['uniform', 'Constant velocity'],
          ['accel', 'Constant +a'],
          ['turn', 'Speed up, then slow'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`rounded-full px-3 py-1.5 text-sm ${
              mode === id ? 'bg-ink text-white' : 'border border-ink/15 bg-paper'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3">
        {[
          ['s–t', data.map((d) => `${x(d.t)},${ys(d.s)}`).join(' ')],
          ['v–t', data.map((d) => `${x(d.t)},${yv(d.v)}`).join(' ')],
          ['a–t', data.map((d) => `${x(d.t)},${ya(d.a)}`).join(' ')],
        ].map(([title, path]) => (
          <div key={title} className="flex items-center gap-3">
            <span className="w-8 shrink-0 text-xs font-semibold">{title}</span>
            <svg viewBox="0 0 230 100" className="w-full rounded-xl bg-paper">
              <line x1="18" y1="88" x2="220" y2="88" stroke="#0f2744" strokeOpacity="0.35" />
              <polyline fill="none" stroke="#0f766e" strokeWidth="2.4" points={path} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ProjectileSim() {
  const [theta, setTheta] = useState(40)
  const [u, setU] = useState(22)
  const g = 9.81
  const rad = (theta * Math.PI) / 180
  const ux = u * Math.cos(rad)
  const uy = u * Math.sin(rad)
  const Tflight = (2 * uy) / g
  const range = (u * u * Math.sin(2 * rad)) / g
  const hmax = (uy * uy) / (2 * g)
  const N = 60
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const t = (Tflight * i) / N
    return { x: ux * t, y: uy * t - 0.5 * g * t * t }
  })
  const xmax = Math.max(range, 1)
  const ymax = Math.max(hmax, 1)
  const sx = (x) => 24 + (x / xmax) * 310
  const sy = (y) => 150 - (y / ymax) * 120

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      <h3 className="font-serif text-lg font-semibold">Launch-angle range lab</h3>
      <p className="mt-1 text-sm text-ink/70">
        Ideal projectile (no air resistance), launched from the origin onto a horizontal surface. Maximum range at{' '}
        <TeX math="45^\circ" />. Complementary angles (e.g. 30° and 60°) share the same range.
      </p>
      <svg viewBox="0 0 360 170" className="mt-3 w-full rounded-xl bg-[#0f2744]">
        <line x1="24" y1="150" x2="340" y2="150" stroke="#f4efe6" strokeOpacity="0.4" />
        <polyline
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="2.5"
          points={pts.map((p) => `${sx(p.x)},${sy(Math.max(p.y, 0))}`).join(' ')}
        />
        <circle cx={sx(pts[0].x)} cy={sy(0)} r="5" fill="#f59e0b" />
        <text x="28" y="22" fill="#f4efe6" fontSize="11">
          θ = {theta}° · R = {range.toFixed(1)} m · H = {hmax.toFixed(1)} m
        </text>
      </svg>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Slider label="Launch angle" value={theta} min={5} max={85} step={1} unit="°" onChange={setTheta} />
        <Slider label="Launch speed" value={u} min={8} max={40} step={0.5} unit="m s⁻¹" onChange={setU} />
      </div>
      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
        <p className="rounded-xl bg-paper p-3">
          Time of flight <span className="block font-semibold tabular-nums">{Tflight.toFixed(2)} s</span>
        </p>
        <p className="rounded-xl bg-paper p-3">
          Range <span className="block font-semibold tabular-nums">{range.toFixed(2)} m</span>
        </p>
        <p className="rounded-xl bg-paper p-3">
          Max height <span className="block font-semibold tabular-nums">{hmax.toFixed(2)} m</span>
        </p>
      </div>
    </div>
  )
}

export function TerminalSim() {
  const [k, setK] = useState(1.2)
  const [m, setM] = useState(2)
  const g = 9.81
  const vT = (m * g) / k
  const pts = Array.from({ length: 50 }, (_, i) => {
    const t = (i / 49) * 12
    const v = vT * (1 - Math.exp(-(k / m) * t))
    return { t, v, a: g * Math.exp(-(k / m) * t) }
  })
  const mapT = (t) => 20 + (t / 12) * 300
  const mapV = (v) => 120 - (v / (vT * 1.05 || 1)) * 95

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      <h3 className="font-serif text-lg font-semibold">Terminal speed (linear drag)</h3>
      <p className="mt-1 text-sm text-ink/70">
        Dropped from rest with <TeX math="F_d = kv" /> opposite velocity. Weight and drag cancel when{' '}
        <TeX math="mg = kv_T" /> so <TeX math="v_T = mg/k" />. Speed approaches <TeX math="v_T" /> asymptotically;
        acceleration falls from <TeX math="g" /> to 0.
      </p>
      <svg viewBox="0 0 340 140" className="mt-3 w-full rounded-xl bg-paper">
        <line
          x1="20"
          y1={mapV(vT)}
          x2="320"
          y2={mapV(vT)}
          stroke="#b45309"
          strokeDasharray="4 4"
        />
        <polyline fill="none" stroke="#0f766e" strokeWidth="2.5" points={pts.map((p) => `${mapT(p.t)},${mapV(p.v)}`).join(' ')} />
        <text x="24" y="18" fontSize="11" fill="#0f2744">
          v(t) → v_T = {vT.toFixed(2)} m s⁻¹
        </text>
      </svg>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Slider label="Drag constant k" value={k} min={0.3} max={4} step={0.1} unit="kg s⁻¹" onChange={setK} />
        <Slider label="Mass m" value={m} min={0.5} max={8} step={0.1} unit="kg" onChange={setM} />
      </div>
    </div>
  )
}
