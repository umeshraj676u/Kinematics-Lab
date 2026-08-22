import { PageHeader, Card, Callout, FormulaCard, TeX } from '../components/ui.jsx'
import { TerminalSim } from '../components/sims.jsx'

export default function ResistancePage() {
  return (
    <>
      <PageHeader
        kicker="1.4 Fluid resistance"
        title="Drag and terminal speed"
        lead="Real fluids push back. The resistance force opposes velocity and grows with speed. Eventually it can cancel weight, and acceleration dies."
      />
      <div className="space-y-4">
        <Card title="Typical models">
          <p>
            For a body moving through a gas or liquid, drag is opposite <TeX math="\vec{v}" />. At low speed a linear
            model <TeX math="F = kv" /> is common; at higher speed <TeX math="F = kv^2" /> is more realistic. Either
            way, faster means a larger opposing force.
          </p>
        </Card>
        <FormulaCard
          title="Terminal speed (linear drag, drop from rest)"
          math="mg = kv_T \quad\Rightarrow\quad v_T = \dfrac{mg}{k}"
        >
          Initially the only force is weight, so a = g downward. As v grows, drag grows. When drag equals weight, net
          force is zero and speed stays at <TeX math="v_T" />.
        </FormulaCard>
        <Callout type="exam">
          Qualitative v–t: concave down toward a horizontal asymptote at <TeX math="v_T" />. Qualitative a–t: starts
          at g and falls toward zero. Do not apply SUVAT to the whole fall — acceleration is not constant.
        </Callout>
        <TerminalSim />
        <Callout type="key">
          Larger mass or smaller k raises terminal speed. A crumpled paper falls faster than a sheet because k is
          smaller for the compact shape, not because “gravity is stronger.”
        </Callout>
      </div>
    </>
  )
}
