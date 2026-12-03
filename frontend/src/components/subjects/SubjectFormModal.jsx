import { useState } from 'react'
import { SUBJECT_COLOR_OPTIONS } from '../../utils/subjectColors'
import { Button } from '../common/Button'
import { FormInput } from '../common/FormInput'
import { Modal } from '../common/Modal'

export function SubjectFormModal({
  isOpen,
  onClose,
  onSave,
  initialSubject = null,
}) {
  const isEditing = Boolean(initialSubject)

  const [formData, setFormData] = useState({
    code: initialSubject?.code || '',
    name: initialSubject?.name || '',
    instructor: initialSubject?.instructor || '',
    credits: initialSubject?.credits ?? 3,
    weeklyGoalHours: initialSubject?.weeklyGoalHours ?? 5,
    targetTopics: initialSubject?.targetTopics ?? 10,
    completedTopics: initialSubject?.completedTopics ?? 0,
    color: initialSubject?.color || 'indigo',
    description: initialSubject?.description || '',
  })
  const [errors, setErrors] = useState({})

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
      nextErrors.name = 'Subject name is required.'
    }
    if (!formData.code.trim()) {
      nextErrors.code = 'Subject code is required (e.g. CS-301).'
    }
    if (Number(formData.weeklyGoalHours) <= 0) {
      nextErrors.weeklyGoalHours = 'Weekly target hours must be at least 1.'
    }
    if (Number(formData.targetTopics) < Number(formData.completedTopics)) {
      nextErrors.completedTopics = 'Completed topics cannot exceed target topics.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave({
      ...formData,
      credits: Number(formData.credits) || 3,
      weeklyGoalHours: Number(formData.weeklyGoalHours) || 4,
      targetTopics: Math.max(1, Number(formData.targetTopics) || 8),
      completedTopics: Math.max(0, Number(formData.completedTopics) || 0),
    })
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Subject' : 'Add New Subject'}
      description={
        isEditing
          ? 'Update your course details and weekly study targets.'
          : 'Add a course to organize tasks, study sessions, and progress.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput
            label="Course Code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="e.g. CS-301"
            error={errors.code}
            required
          />
          <FormInput
            label="Subject Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Data Structures"
            error={errors.name}
            className="sm:col-span-2"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            label="Instructor"
            name="instructor"
            value={formData.instructor}
            onChange={handleChange}
            placeholder="e.g. Dr. Nadia Karim"
          />
          <FormInput
            label="Credits"
            name="credits"
            type="number"
            min="1"
            max="10"
            value={formData.credits}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput
            label="Weekly Target (hrs)"
            name="weeklyGoalHours"
            type="number"
            min="1"
            max="40"
            value={formData.weeklyGoalHours}
            onChange={handleChange}
            error={errors.weeklyGoalHours}
          />
          <FormInput
            label="Total Topics"
            name="targetTopics"
            type="number"
            min="1"
            max="100"
            value={formData.targetTopics}
            onChange={handleChange}
          />
          <FormInput
            label="Completed Topics"
            name="completedTopics"
            type="number"
            min="0"
            max="100"
            value={formData.completedTopics}
            onChange={handleChange}
            error={errors.completedTopics}
          />
        </div>

        {/* Color picker */}
        <div>
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Subject Color
          </span>
          <div className="flex flex-wrap gap-2.5">
            {SUBJECT_COLOR_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, color: option.value }))
                }
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  formData.color === option.value
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${option.dotClass}`} />
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="subject-description"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Short Notes (Optional)
          </label>
          <textarea
            id="subject-description"
            name="description"
            rows={2}
            value={formData.description}
            onChange={handleChange}
            placeholder="Key topics, syllabus overview, or exam goals..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            {isEditing ? 'Save Changes' : 'Add Subject'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
