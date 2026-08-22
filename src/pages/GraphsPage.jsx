import { PageHeader, Card, Callout, TeX } from '../components/ui.jsx'
import { GraphsPlayground } from '../components/sims.jsx'

export default function GraphsPage() {
  return (
    <>
      <PageHeader
        kicker="1.3 Graphical kinematics"
        title="Motion graphs"
        lead="When acceleration is not constant, SUVAT is illegal. Gradient and area still work. Learn the dictionary, then practise reading shapes — not memorising pictures."
      />
      <div className="space-y-4">
        <Card title="The gradient–area dictionary">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead>
                <tr className="border-b border-ink/15">
                  <th className="py-2 pr-3">Graph</th>
                  <th className="py-2 pr-3">Gradient</th>
                  <th className="py-2">Area under curve</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <td className="py-2 pr-3">s against t</td>
                  <td className="py-2 pr-3">velocity</td>
                  <td className="py-2">not used in this course</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-2 pr-3">v against t</td>
                  <td className="py-2 pr-3">acceleration</td>
                  <td className="py-2">change in position (displacement)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">a against t</td>
                  <td className="py-2 pr-3">not required</td>
                  <td className="py-2">change in velocity</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
        <Callout type="exam">
          Area below the t-axis on a v–t graph is negative displacement. Total distance is the sum of absolute areas.
          Average velocity uses net area; average speed uses total |area|.
        </Callout>
        <GraphsPlayground />
        <Card title="Reading curvature">
          <p>
            To sketch v from s: at each instant, is the s–t tangent positive, zero, or negative — and is it getting
            steeper? Zero gradient on s–t means instantaneously at rest. Inflection or a change from concave up to
            down on s–t is where a changes sign (gradient of v changes sign).
          </p>
        </Card>
        <Callout type="myth">
          A horizontal s–t segment is rest. A horizontal v–t segment is constant velocity (which might be non-zero).
          A horizontal a–t segment is constant acceleration — including a = 0.
        </Callout>
      </div>
    </>
  )
}
