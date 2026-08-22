import { PageHeader, Card, Callout, FormulaCard, TeX } from '../components/ui.jsx'
import { DisplacementSim } from '../components/sims.jsx'

export default function DistancePage() {
  return (
    <>
      <PageHeader
        kicker="1.1 Scalars and vectors on a line"
        title="Distance vs displacement"
        lead="On a straight line, position is a signed coordinate. Displacement is how the coordinate changed. Distance is how far the object actually travelled along its path."
      />
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Position">
            <p>
              Choose an origin and a positive direction. Horizontal lines often use <TeX math="x" />, vertical{' '}
              <TeX math="y" />, a generic line <TeX math="s" />. The choice of which way is positive is arbitrary — but
              you must stick to it.
            </p>
          </Card>
          <FormulaCard title="Displacement" math="\Delta s = s_{\text{final}} - s_{\text{initial}}">
            Displacement is a vector. On a line it is just a signed number: positive towards increasing{' '}
            <TeX math="s" />.
          </FormulaCard>
        </div>
        <Callout type="definition">
          <strong>Distance</strong> is the length of the path actually followed (always ≥ 0, a scalar).{' '}
          <strong>Displacement</strong> is the change in position (signed). They match in magnitude only if the motion
          never reverses.
        </Callout>
        <DisplacementSim />
        <Callout type="exam">
          If a question gives a round trip that ends where it started, displacement is zero even if the odometer
          (distance) is large. Average velocity then vanishes; average speed does not.
        </Callout>
        <Callout type="myth">
          “Displacement is just the positive version of distance.” No: displacement can be negative, and its magnitude
          can be smaller than the distance when the object turns around.
        </Callout>
      </div>
    </>
  )
}
