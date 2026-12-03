import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Lock, LogIn, Mail, Sparkles } from 'lucide-react'
import { Alert } from '../../components/common/Alert'
import { Button } from '../../components/common/Button'
import { FormInput } from '../../components/common/FormInput'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../hooks/useAuth'
import { validateLoginForm } from '../../utils/validators'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, loginAsDemo } = useAuth()

  const redirectPath = location.state?.from?.pathname || '/dashboard'

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [authError, setAuthError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (authError) {
      setAuthError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const errors = validateLoginForm(formData)

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    const result = login(formData)
    if (!result.success) {
      setAuthError(result.error)
      return
    }

    navigate(redirectPath, { replace: true })
  }

  const handleDemoLogin = () => {
    loginAsDemo()
    navigate(redirectPath, { replace: true })
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to open your personal study dashboard and continue your streak."
      footerPrompt="Don't have an account yet?"
      footerLinkLabel="Sign up for free"
      footerLinkTo="/register"
      sideHeading="Pick up right where you left off."
      sideDescription="Access your subjects, today's priority tasks, study timer, and upcoming calendar events in one focused space."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {authError && <Alert tone="error">{authError}</Alert>}

        <FormInput
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@university.edu"
          icon={Mail}
          autoComplete="email"
          error={fieldErrors.email}
          required
        />

        <FormInput
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          icon={Lock}
          autoComplete="current-password"
          error={fieldErrors.password}
          required
        />

        <Button type="submit" variant="primary" size="lg" className="w-full">
          <LogIn className="h-4 w-4" />
          Sign In
        </Button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 font-medium text-slate-400">
              or test instantly
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={handleDemoLogin}
          className="w-full"
        >
          <Sparkles className="h-4 w-4" />
          Continue as Demo Student
        </Button>

        <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-center text-xs text-slate-500">
          Demo credentials:{' '}
          <span className="font-medium text-slate-700">
            alex.rahman@studyspace.edu
          </span>{' '}
          / <span className="font-medium text-slate-700">password123</span>
        </p>
      </form>
    </AuthLayout>
  )
}
