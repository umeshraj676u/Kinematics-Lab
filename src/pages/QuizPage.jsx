import { PageHeader } from '../components/ui.jsx'
import Quiz from '../components/Quiz.jsx'
import { QUESTIONS } from '../data/quiz.js'

export default function QuizPage() {
  return (
    <>
      <PageHeader
        kicker="Self-assessment"
        title="Check yourself"
        lead="Immediate feedback, with a short why. These items target IB misconceptions, not trivia recall."
      />
      <Quiz questions={QUESTIONS} />
    </>
  )
}
