import { ArrowLeft } from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { BrandLogo } from '../components/common/BrandLogo'
import { Button } from '../components/common/Button'
import { LandingPage } from '../pages/public/LandingPage'

function AuthRoutePlaceholder({ title, description, alternateLabel, alternateTo }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-5 flex justify-center">
          <BrandLogo />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">{description}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button to="/" variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <Button to={alternateTo} variant="primary" size="sm">
            {alternateLabel}
          </Button>
        </div>
      </div>
    </main>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={
          <AuthRoutePlaceholder
            title="Student Login"
            description="Login UI and authentication flow will be built in the next step."
            alternateLabel="Go to Sign Up"
            alternateTo="/register"
          />
        }
      />
      <Route
        path="/register"
        element={
          <AuthRoutePlaceholder
            title="Create Your Study Space"
            description="Sign Up UI and registration flow will be built in the next step."
            alternateLabel="Go to Login"
            alternateTo="/login"
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
