import { PageHeader, Card, Callout } from '../components/ui.jsx'

export default function Introduction() {
  return (
    <>
      <PageHeader
        kicker="Chapter 1 · Kinematics"
        title="Describing motion without asking why"
        lead="Kinematics is the language of motion: position, displacement, velocity, acceleration, graphs, and trajectories. Forces come later. Here we learn to measure and model how things move — on a line, then in a plane."
      />
      <div className="grid gap-4">
        <Card title="What you will be able to do">
          <ul className="list-disc space-y-1 pl-5">
            <li>Tell distance from displacement, and speed from velocity, including sign conventions on a line.</li>
            <li>Use the four constant-acceleration (SUVAT) relations only when acceleration is constant.</li>
            <li>Read gradient and area on s–t, v–t and a–t graphs — including when a is not constant.</li>
            <li>Split projectile motion into independent horizontal (a = 0) and vertical (a = −g) parts.</li>
            <li>Explain qualitatively how fluid resistance produces a terminal speed.</li>
          </ul>
        </Card>
        <Callout type="key">
          This module is rebuilt from IB Diploma Chapter 1 (Tsokos, Unit A). Prose is rewritten into cards, labs and
          quizzes. Formulas match the standard kinematic model used in the course: take up positive unless a problem
          states otherwise, and never mix g = 9.81 with g = 10 in the same calculation.
        </Callout>
        <Card title="Guiding questions">
          <p>Which equations actually describe a given motion — and when are they forbidden?</p>
          <p>How does a graph encode the same information as an equation, especially when acceleration varies?</p>
        </Card>
      </div>
    </>
  )
}
