import { PageHeader, Card, Callout, FormulaCard, TeX } from '../components/ui.jsx'
import { ProjectileSim } from '../components/sims.jsx'

export default function ProjectilePage() {
  return (
    <>
      <PageHeader
        kicker="1.4 Two independent motions"
        title="Projectile motion"
        lead="Ignore air resistance. Horizontal motion has zero acceleration. Vertical motion is free fall. Time is the shared clock that couples them into a parabola."
      />
      <div className="space-y-4">
        <Callout type="key">
          A ball dropped from rest and a ball launched horizontally from the same height hit the ground together:
          their vertical motions are identical. Horizontal velocity does not “keep it up.”
        </Callout>
        <div className="grid gap-4">
          <FormulaCard
            title="Launch components (origin at launch)"
            math="u_x = u\cos\theta,\quad u_y = u\sin\theta"
          />
          <FormulaCard
            title="Velocity components"
            math="v_x = u\cos\theta,\qquad v_y = u\sin\theta - gt"
          />
          <FormulaCard
            title="Position components"
            math="x = ut\cos\theta,\qquad y = ut\sin\theta - \tfrac12 gt^2"
          />
        </div>
        <Callout type="exam">
          Put the origin at the launch point and decide the sign of g. You should be able to derive time to apex,
          max height and range — do not treat them as magic formulae to memorise.
        </Callout>
        <div className="grid gap-4 md:grid-cols-2">
          <FormulaCard title="Time to highest point" math="t_{\text{top}} = \dfrac{u\sin\theta}{g}" />
          <FormulaCard title="Maximum height" math="H = \dfrac{u^2\sin^2\theta}{2g}" />
          <FormulaCard title="Time of flight (level ground)" math="T = \dfrac{2u\sin\theta}{g}" />
          <FormulaCard title="Range (level ground)" math="R = \dfrac{u^2\sin 2\theta}{g}" />
        </div>
        <Card title="Complementary angles">
          <p>
            <TeX math="\sin 2\theta" /> is the same for <TeX math="\theta" /> and <TeX math="90^\circ-\theta" />, so
            30° and 60° give the same range at the same speed. Maximum range on level ground is at{' '}
            <TeX math="45^\circ" /> because <TeX math="\sin 2\theta = 1" /> then.
          </p>
        </Card>
        <ProjectileSim />
        <Callout type="myth">
          Speed is not constant along the parabola. Speed is minimum at the top (only <TeX math="u_x" /> remains).
          Kinetic energy at the top is <TeX math="\tfrac12 m (u\cos\theta)^2" />, not zero unless the launch was
          vertical.
        </Callout>
      </div>
    </>
  )
}
