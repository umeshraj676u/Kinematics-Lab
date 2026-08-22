import { PageHeader, Card, FormulaCard, Callout, TeX } from '../components/ui.jsx'

export default function SummaryPage() {
  return (
    <>
      <PageHeader
        kicker="Wrap-up"
        title="Chapter 1 on one screen"
        lead="Keep the assumptions next to the formulae. That is what IB markers reward."
      />
      <div className="space-y-4">
        <Card title="Vocabulary">
          <ul className="list-disc pl-5">
            <li>Distance (scalar, path length) ≠ displacement (vector, Δs).</li>
            <li>Speed (scalar) ≠ velocity (vector). Instantaneous speed = |v|.</li>
            <li>Acceleration = rate of change of velocity = gradient of v–t.</li>
          </ul>
        </Card>
        <FormulaCard math="v=u+at,\quad \Delta s=\left(\frac{u+v}{2}\right)t,\quad \Delta s=ut+\tfrac12 at^2,\quad v^2=u^2+2a\Delta s" />
        <Callout type="exam">
          SUVAT ⇔ constant a on a line. Graphs ⇔ always. Projectiles ⇔ split axes, aₓ = 0, aᵧ = −g. Drag ⇔ a is not
          constant; terminal speed when drag = weight.
        </Callout>
        <Card title="Graph dictionary">
          <p>
            Gradient of s–t is v. Gradient of v–t is a. Area of v–t is Δs. Area of a–t is Δv.
          </p>
        </Card>
        <Card title="Projectile (level ground)">
          <p>
            <TeX math="H = u^2\sin^2\theta/(2g)" />, <TeX math="R = u^2\sin 2\theta / g" />, max R at 45°, complementary
            angles share R.
          </p>
        </Card>
      </div>
    </>
  )
}
