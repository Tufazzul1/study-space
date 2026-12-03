import { useState } from 'react'
import { getTodayISO } from '../../utils/dateUtils'
import { Button } from '../common/Button'
import { FormInput } from '../common/FormInput'
import { FormSelect } from '../common/FormSelect'
import { Modal } from '../common/Modal'

const PRIORITY_OPTIONS = [
  { value: 'high', label: 'High Priority' },
  { value: 'medium', label: 'Medium Priority' },
  { value: 'low', label: 'Low Priority' },
]

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
]

export function TaskFormModal({
  isOpen,
  onClose,
  onSave,
  subjects = [],
  initialTask = null,
}) {
  const isEditing = Boolean(initialTask)

  const [formData, setFormData] = useState({
    title: initialTask?.title || '',
    description: initialTask?.description || '',
    subjectId: initialTask?.subjectId || subjects[0]?.id || '',
    dueDate: initialTask?.dueDate || getTodayISO(),
    priority: initialTask?.priority || 'medium',
    status: initialTask?.status || 'pending',
    estimatedMinutes: initialTask?.estimatedMinutes ?? 45,
  })
  const [errors, setErrors] = useState({})

  const subjectOptions = [
    { value: '', label: 'General / No Subject' },
    ...subjects.map((subject) => ({
      value: subject.id,
      label: `${subject.code} — ${subject.name}`,
    })),
  ]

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

    if (!formData.title.trim()) {
      nextErrors.title = 'Task title is required.'
    }
    if (!formData.dueDate) {
      nextErrors.dueDate = 'Please choose a due date.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave({
      ...formData,
      subjectId: formData.subjectId || null,
      estimatedMinutes: Math.max(5, Number(formData.estimatedMinutes) || 30),
    })
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Study Task' : 'Create Study Task'}
      description={
        isEditing
          ? 'Update task details, due date, or priority.'
          : 'Plan a new assignment, reading, or practice task.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Task Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Solve 5 Dijkstra & BFS graph problems"
          error={errors.title}
          required
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormSelect
            label="Subject"
            name="subjectId"
            value={formData.subjectId}
            onChange={handleChange}
            options={subjectOptions}
          />

          <FormInput
            label="Due Date"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            error={errors.dueDate}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormSelect
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={PRIORITY_OPTIONS}
          />

          <FormSelect
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={STATUS_OPTIONS}
          />

          <FormInput
            label="Est. Minutes"
            name="estimatedMinutes"
            type="number"
            min="5"
            max="600"
            value={formData.estimatedMinutes}
            onChange={handleChange}
          />
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Notes / Details (Optional)
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Chapters to cover, problem numbers, or submission notes..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
