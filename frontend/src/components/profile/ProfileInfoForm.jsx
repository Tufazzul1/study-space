import { useState } from 'react'
import { BookOpen, Building2, Edit2, GraduationCap, Mail, Save, User, X } from 'lucide-react'
import { Alert } from '../common/Alert'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { FormInput } from '../common/FormInput'
import { FormSelect } from '../common/FormSelect'

const ACADEMIC_LEVEL_OPTIONS = [
  { value: 'Undergraduate', label: 'Undergraduate' },
  { value: 'Undergraduate — Year 1', label: 'Undergraduate — Year 1' },
  { value: 'Undergraduate — Year 2', label: 'Undergraduate — Year 2' },
  { value: 'Undergraduate — Year 3', label: 'Undergraduate — Year 3' },
  { value: 'Undergraduate — Year 4', label: 'Undergraduate — Year 4' },
  { value: 'High School', label: 'High School' },
  { value: 'Postgraduate', label: 'Postgraduate' },
  { value: 'Self-Paced Learner', label: 'Self-Paced Learner' },
]

function buildFormState(user) {
  return {
    name: user?.name || '',
    academicLevel: user?.academicLevel || 'Undergraduate',
    major: user?.major || '',
    university: user?.university || '',
  }
}

export function ProfileInfoForm({ user, onSave }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(() => buildFormState(user))
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')

  const startEditing = () => {
    setFormData(buildFormState(user))
    setErrors({})
    setStatusMessage('')
    setIsEditing(true)
  }

  const handleCancel = () => {
    setFormData(buildFormState(user))
    setErrors({})
    setIsEditing(false)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Full name is required.'
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave({
      name: formData.name.trim(),
      academicLevel: formData.academicLevel,
      major: formData.major.trim(),
      university: formData.university.trim(),
    })

    setIsEditing(false)
    setStatusMessage('Profile details updated and saved.')
    window.setTimeout(() => setStatusMessage(''), 3500)
  }

  return (
    <Card>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
            Personal & Academic Information
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Keep your student profile up to date across your workspace.
          </p>
        </div>

        {!isEditing && (
          <Button type="button" variant="outline" size="sm" onClick={startEditing}>
            <Edit2 className="h-3.5 w-3.5" />
            Edit Profile
          </Button>
        )}
      </div>

      {statusMessage && (
        <Alert tone="success" className="mb-4">
          {statusMessage}
        </Alert>
      )}

      {!isEditing ? (
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Full Name</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              {user?.name?.trim() || 'Not provided'}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Email Address</dt>
            <dd className="mt-1 truncate text-sm font-semibold text-slate-900">
              {user?.email?.trim() || 'Not provided'}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Academic Level</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              {user?.academicLevel?.trim() || 'Not specified'}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Major / Focus</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              {user?.major?.trim() || 'Not specified'}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 sm:col-span-2">
            <dt className="text-xs font-medium text-slate-500">
              University / Institution
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              {user?.university?.trim() || 'Not specified'}
            </dd>
          </div>
        </dl>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              icon={User}
              error={errors.name}
              required
            />

            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={user?.email || ''}
              onChange={() => {}}
              icon={Mail}
              disabled
              hint="Email changes will be managed after Firebase Auth integration."
              className="opacity-80"
            />
          </div>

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
              value={formData.major}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
              icon={BookOpen}
            />
          </div>

          <FormInput
            label="University / Institution"
            name="university"
            value={formData.university}
            onChange={handleChange}
            placeholder="e.g. Metro State University"
            icon={Building2}
          />

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <Button type="button" variant="outline" size="sm" onClick={handleCancel}>
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </form>
      )}
    </Card>
  )
}
