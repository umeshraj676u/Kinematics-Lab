import { PageHeader, Card, Callout, FormulaCard, TeX } from '../components/ui.jsx'

export default function AccelerationPage() {
  return (
    <>
      <PageHeader
        kicker="1.2 Changing velocity"
        title="Acceleration"
        lead="Acceleration is the rate of change of velocity — the gradient of a v–t graph. On a line it is signed: positive a means v is becoming more positive, not necessarily that the object is 'speeding up'."
      />
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <FormulaCard title="Average acceleration" math="\bar{a} = \dfrac{\Delta v}{\Delta t}" />
          <FormulaCard title="Instantaneous acceleration" math="a = \lim_{\Delta t \to 0} \dfrac{\Delta v}{\Delta t}" />
        </div>
        <Callout type="myth">
          Negative acceleration is not automatically “deceleration.” If velocity is already negative (moving towards
          −s) and a is more negative, the object is speeding up. Speeding up means velocity and acceleration have the{' '}
          <em>same sign</em>.
        </Callout>
        <Card title="Uniformly accelerated motion">
          <p>
            Constant <TeX math="a" /> means v–t is a straight line with non-zero slope. In equal time intervals,
            velocity changes by equal amounts. Instantaneous and average acceleration then coincide.
          </p>
        </Card>
        <Callout type="key">
          Free fall (no air resistance): acceleration is <TeX math="g \approx 9.8\,\mathrm{m\,s^{-2}}" /> downward,
          often taken as <TeX math="10\,\mathrm{m\,s^{-2}}" /> in IB numerical work when the paper allows. If up is
          positive, write <TeX math="a = -g" />.
        </Callout>
        <Card title="s–t shape for constant a">
          <p>
            Position vs time is a parabola. Concave up (“holds water”) means <TeX math="a > 0" />; concave down means{' '}
            <TeX math="a < 0" />.
          </p>
        </Card>
      </div>
    </>
  )
}
