import { PageHeader, Card, Callout, FormulaCard, TeX } from '../components/ui.jsx'
import { SuvatSim } from '../components/sims.jsx'

export default function EquationsPage() {
  return (
    <>
      <PageHeader
        kicker="1.2 SUVAT"
        title="Equations of motion"
        lead="Four relations, one assumption: motion on a straight line with constant acceleration. If a is not constant, stop — use graphs instead."
      />
      <div className="space-y-4">
        <div className="grid gap-4">
          <FormulaCard title="Velocity after time t" math="v = u + at" />
          <FormulaCard
            title="Displacement from average velocity"
            math="\Delta s = \left(\dfrac{u+v}{2}\right) t"
          />
          <FormulaCard title="Displacement without final v" math="\Delta s = ut + \tfrac12 at^2" />
          <FormulaCard title="Eliminate time" math="v^2 = u^2 + 2a\,\Delta s" />
        </div>
        <Callout type="exam">
          List the knowns. If time is missing, <TeX math="v^2 = u^2 + 2a\Delta s" /> is usually the move. If
          acceleration is missing but u, v, t are known, the average-velocity form is fastest. Never use these if a
          varies.
        </Callout>
        <Card title="Where they come from (short)">
          <p>
            From the definition of constant a: <TeX math="a = (v-u)/t" /> rearranges to the first equation. The area
            of the v–t trapezium is displacement, giving the average of u and v times t. Substitute{' '}
            <TeX math="v = u+at" /> to get the quadratic in t. Eliminating t between the first two yields the
            time-free equation.
          </p>
        </Card>
        <SuvatSim />
        <Callout type="definition">
          Symbols: <TeX math="u" /> initial velocity, <TeX math="v" /> velocity at time t, <TeX math="a" /> constant
          acceleration, <TeX math="\Delta s = s - s_i" />. If you set <TeX math="s_i = 0" />, textbooks often write s
          for displacement.
        </Callout>
      </div>
    </>
  )
}
