import { PageHeader, Card, Callout, FormulaCard, TeX } from '../components/ui.jsx'

export default function SpeedPage() {
  return (
    <>
      <PageHeader
        kicker="1.1 Uniform motion"
        title="Speed vs velocity"
        lead="Velocity cares about displacement and direction. Speed cares about path length. Instantaneous speed is the magnitude of instantaneous velocity."
      />
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <FormulaCard title="Average velocity" math="\bar{v} = \dfrac{\Delta s}{\Delta t}">
            Total displacement over total time. Sign of <TeX math="\bar{v}" /> matches the net direction of{' '}
            <TeX math="\Delta s" />.
          </FormulaCard>
          <FormulaCard title="Average speed" math="\text{average speed} = \dfrac{\text{total distance}}{\Delta t}">
            Always non-negative. Equal to <TeX math="|\bar{v}|" /> only when the object does not reverse.
          </FormulaCard>
        </div>
        <Card title="Uniform (constant-velocity) motion">
          <p>
            In equal time intervals, position changes by equal amounts. Then{' '}
            <TeX math="v = \Delta s / \Delta t" /> is constant and
          </p>
          <TeX math="s = s_i + vt" display />
          <p>
            The s–t graph is a straight line (gradient <TeX math="v" />); the v–t graph is a horizontal line. The area
            under v–t from 0 to <TeX math="t" /> is the displacement <TeX math="vt" />.
          </p>
        </Card>
        <Callout type="exam">
          <TeX math="s = s_i + vt" /> is legal only when velocity is constant. If speed is constant but direction
          changes, velocity is not constant — do not use this formula for the whole trip.
        </Callout>
        <Callout type="key">
          Round trip at 15 m s⁻¹ out and 30 m s⁻¹ back: average speed is not 22.5 m s⁻¹. Time is not shared equally.
          If the one-way distance is <TeX math="d" />, times are <TeX math="d/15" /> and <TeX math="d/30" />, so average
          speed is <TeX math="2d / (d/15 + d/30) = 20" /> m s⁻¹. Average velocity is 0.
        </Callout>
        <Card title="Instantaneous velocity">
          <p>
            When velocity is not constant, average velocity over a long interval hides the story. Instantaneous
            velocity is the limit
          </p>
          <TeX math="v = \lim_{\Delta t \to 0} \dfrac{\Delta s}{\Delta t}" display />
          <p>
            Geometrically: draw the tangent to the s–t curve; its gradient is <TeX math="v" /> at that instant.
          </p>
        </Card>
      </div>
    </>
  )
}
