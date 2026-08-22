import { PageHeader, TeX } from '../components/ui.jsx'
import { WorkedExample } from '../components/WorkedExample.jsx'

export default function ExamplesPage() {
  return (
    <>
      <PageHeader
        kicker="Problem solving"
        title="Worked examples"
        lead="Reveal one step at a time. Set axes first, write knowns, then pick the legal equation. Numbers use g = 10 m s⁻² where the original IB-style problems do."
      />
      <div className="space-y-6">
        <WorkedExample
          id="1.1"
          title="Two cyclists approaching"
          prompt="Cyclist A starts at 0 km with velocity +20 km h⁻¹. Cyclist B starts at 150 km with velocity −30 km h⁻¹. When and where do they meet? What is each displacement? If B starts 1 h later, when do they meet?"
          steps={[
            {
              title: 'Write position functions',
              body: 'Constant velocity, so s = si + vt for each rider. Let t be hours after A starts.',
              math: 's_A = 20t,\\qquad s_B = 150 - 30t',
            },
            {
              title: 'Set positions equal',
              body: 'They meet when they share a coordinate.',
              math: '20t = 150 - 30t \\Rightarrow 50t = 150 \\Rightarrow t = 3.0\\,\\mathrm{h}',
            },
            {
              title: 'Meeting position and displacements',
              body: 'sA = 20 × 3.0 = 60 km. Displacement of A is +60 km; of B is 60 − 150 = −90 km.',
            },
            {
              title: 'B delayed by 1 h',
              body: 'When clock time is t, B has been moving only (t − 1) h.',
              math: '20t = 150 - 30(t-1) \\Rightarrow 50t = 180 \\Rightarrow t = 3.6\\,\\mathrm{h}',
            },
          ]}
        />
        <WorkedExample
          id="1.2"
          title="Time to stop"
          prompt="A particle has u = 12 m s⁻¹ and constant a = −3.0 m s⁻². When is it instantaneously at rest?"
          steps={[
            {
              title: 'Unknown is t; v = 0 at the instant of rest',
              body: 'Use v = u + at.',
              math: '0 = 12 + (-3.0)t \\Rightarrow t = 4.0\\,\\mathrm{s}',
            },
          ]}
        />
        <WorkedExample
          id="1.4"
          title="Find a without time"
          prompt="A car goes from u = 5.0 m s⁻¹ to v = 7.0 m s⁻¹ over Δs = 20 m. Find a."
          steps={[
            {
              title: 'Time is not given',
              body: 'Use the time-free equation.',
              math: 'v^2 = u^2 + 2a\\Delta s \\Rightarrow 7.0^2 = 5.0^2 + 2a(20)',
            },
            {
              title: 'Solve',
              math: '49 = 25 + 40a \\Rightarrow a = 0.60\\,\\mathrm{m\\,s^{-2}}',
            },
          ]}
        />
        <WorkedExample
          id="1.9"
          title="Cliff throw (g = 10 m s⁻², up positive)"
          prompt="Thrown up at 20 m s⁻¹ from a 25 m cliff. Find max height above launch, time to apex, time to the sea, and impact speed."
          steps={[
            {
              title: 'Axes',
              body: 'Origin at launch, up positive, so a = −10 m s⁻². Sea is at y = −25 m.',
            },
            {
              title: 'Max height from v = 0',
              math: '0 = 20^2 - 2\\times 10\\, y \\Rightarrow y = 20\\,\\mathrm{m}',
            },
            {
              title: 'Time to apex',
              math: '0 = 20 - 10t \\Rightarrow t = 2.0\\,\\mathrm{s}',
            },
            {
              title: 'Time to sea (quadratic)',
              body: 'y = ut − ½gt² with y = −25.',
              math: '-25 = 20t - 5t^2 \\Rightarrow t^2 - 4t - 5 = 0 \\Rightarrow t = 5.0\\,\\mathrm{s}',
            },
            {
              title: 'Impact velocity',
              body: 'v = 20 − 10×5.0 = −30 m s⁻¹, so speed 30 m s⁻¹ (direction downward).',
            },
          ]}
        />
        <WorkedExample
          id="1.12"
          title="Horizontal launch"
          prompt="Launched horizontally at 15 m s⁻¹ from 20 m. Take g = 10 m s⁻². Find flight time, range, and impact speed."
          steps={[
            {
              title: 'Vertical drop only',
              body: 'θ = 0 so uy = 0 and y = −½gt². Ground at y = −20 m.',
              math: '-20 = -5t^2 \\Rightarrow t = 2.0\\,\\mathrm{s}',
            },
            {
              title: 'Range',
              math: 'x = ut = 15\\times 2.0 = 30\\,\\mathrm{m}',
            },
            {
              title: 'Impact speed',
              math: 'v^2 = u^2 - 2gy = 15^2 - 2(10)(-20) = 625 \\Rightarrow v = 25\\,\\mathrm{m\\,s^{-1}}',
            },
          ]}
        />
        <p className="text-sm text-ink/60">
          Extra check: <TeX math="v_x" /> stays 15 m s⁻¹; <TeX math="v_y = -gt = -20" /> m s⁻¹;{' '}
          <TeX math="\sqrt{15^2+20^2} = 25" /> m s⁻¹. Same answer.
        </p>
      </div>
    </>
  )
}
