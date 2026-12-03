import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, GraduationCap, Lock, Mail, User, UserPlus } from 'lucide-react'
import { Alert } from '../../components/common/Alert'
import { Button } from '../../components/common/Button'
import { FormInput } from '../../components/common/FormInput'
import { FormSelect } from '../../components/common/FormSelect'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../hooks/useAuth'
import { validateRegisterForm } from '../../utils/validators'

const ACADEMIC_LEVEL_OPTIONS = [
  { value: 'Undergraduate', label: 'Undergraduate' },
  { value: 'High School', label: 'High School' },
  { value: 'Postgraduate', label: 'Postgraduate' },
  { value: 'Self-Paced Learner', label: 'Self-Paced Learner' },
]

export function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    academicLevel: 'Undergraduate',
    major: '',
    password: '',
    confirmPassword: '',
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
    const errors = validateRegisterForm(formData)

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    const result = register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      major: formData.major,
      academicLevel: formData.academicLevel,
    })

    if (!result.success) {
      setAuthError(result.error)
      return
    }

    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up your personal Study Space to organize subjects, tasks, and focus sessions."
      footerPrompt="Already have an account?"
      footerLinkLabel="Sign in here"
      footerLinkTo="/login"
      sideHeading="Build calmer, consistent study habits."
      sideDescription="Create your own isolated academic workspace in seconds—ready for your courses, assignments, and study goals."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {authError && <Alert tone="error">{authError}</Alert>}

        <FormInput
          label="Full Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Alex Rahman"
          icon={User}
          autoComplete="name"
          error={fieldErrors.name}
          required
        />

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

        <div className="grid gap-4 sm:grid-cols-2">
          <FormSelect
            label="Academic Level"
            name="academicLevel"
            value={formData.academicLevel}
            onChange={handleChange}
            options={ACADEMIC_LEVEL_OPTIONS}
            icon={GraduationCap}
          />

          <FormInput
            label="Major / Focus"
            name="major"
            type="text"
            value={formData.major}
            onChange={handleChange}
            placeholder="e.g. Computer Science"
            icon={BookOpen}
          />
        </div>

        <FormInput
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a password"
          hint="Must be at least 6 characters."
          icon={Lock}
          autoComplete="new-password"
          error={fieldErrors.password}
          required
        />

        <FormInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter your password"
          icon={Lock}
          autoComplete="new-password"
          error={fieldErrors.confirmPassword}
          required
        />

        <Button type="submit" variant="primary" size="lg" className="w-full">
          <UserPlus className="h-4 w-4" />
          Create Free Account
        </Button>
      </form>
    </AuthLayout>
  )
}
