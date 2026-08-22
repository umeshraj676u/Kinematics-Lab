import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'

const Introduction = lazy(() => import('./pages/Introduction.jsx'))
const DistancePage = lazy(() => import('./pages/DistancePage.jsx'))
const SpeedPage = lazy(() => import('./pages/SpeedPage.jsx'))
const AccelerationPage = lazy(() => import('./pages/AccelerationPage.jsx'))
const EquationsPage = lazy(() => import('./pages/EquationsPage.jsx'))
const GraphsPage = lazy(() => import('./pages/GraphsPage.jsx'))
const ProjectilePage = lazy(() => import('./pages/ProjectilePage.jsx'))
const ResistancePage = lazy(() => import('./pages/ResistancePage.jsx'))
const ExamplesPage = lazy(() => import('./pages/ExamplesPage.jsx'))
const QuizPage = lazy(() => import('./pages/QuizPage.jsx'))
const SummaryPage = lazy(() => import('./pages/SummaryPage.jsx'))

function Fallback() {
  return <p className="p-8 text-sm text-ink/60">Loading topic…</p>
}

export default function App() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Introduction />} />
          <Route path="/distance" element={<DistancePage />} />
          <Route path="/speed" element={<SpeedPage />} />
          <Route path="/acceleration" element={<AccelerationPage />} />
          <Route path="/equations" element={<EquationsPage />} />
          <Route path="/graphs" element={<GraphsPage />} />
          <Route path="/projectile" element={<ProjectilePage />} />
          <Route path="/resistance" element={<ResistancePage />} />
          <Route path="/examples" element={<ExamplesPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/summary" element={<SummaryPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
