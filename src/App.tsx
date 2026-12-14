import { Route, Routes } from 'react-router-dom'
import { PageLayout } from './components/PageLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AboutPage } from './pages/About'
import { ApplyNowPage } from './pages/ApplyNow'
import { ContactPage } from './pages/Contact'
import { DashboardPage } from './pages/Dashboard'
import { HomePage } from './pages/Home'
import { NotFoundPage } from './pages/NotFound'
import { ProgramDetailsPage } from './pages/ProgramDetails'
import { ProgramsPage } from './pages/Programs'
import { LoginPage } from './pages/Login'
import { RegisterPage } from './pages/Register'
import { UniversitiesPage } from './pages/Universities'
import { UniversityDetailsPage } from './pages/UniversityDetails'

export default function App() {
  return (
    <PageLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/programs/:programId" element={<ProgramDetailsPage />} />
        <Route path="/universities" element={<UniversitiesPage />} />
        <Route path="/universities/:universityId" element={<UniversityDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/apply" element={<ApplyNowPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageLayout>
  )
}
