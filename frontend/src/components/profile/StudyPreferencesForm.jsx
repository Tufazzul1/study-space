import { useState } from 'react'
import { Bell, RotateCcw, Save, Target, Timer } from 'lucide-react'
import { Alert } from '../common/Alert'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { FormInput } from '../common/FormInput'

function buildPreferencesState(user) {
  return {
    dailyHours: user?.goals?.dailyHours ?? 3,
    weeklyHours: user?.goals?.weeklyHours ?? 18,
    focusMinutes: user?.pomodoroSettings?.focusMinutes ?? 25,
    shortBreakMinutes: user?.pomodoroSettings?.shortBreakMinutes ?? 5,
    longBreakMinutes: user?.pomodoroSettings?.longBreakMinutes ?? 15,
    dailyReminder: user?.notifications?.dailyReminder ?? true,
    taskDeadlines: user?.notifications?.taskDeadlines ?? true,
    weeklySummary: user?.notifications?.weeklySummary ?? false,
  }
}

const NOTIFICATION_TOGGLES = [
  {
    key: 'dailyReminder',
    label: 'Daily study reminders',
    description: 'Show daily focus reminders in the workspace notifications.',
  },
  {
    key: 'taskDeadlines',
    label: 'Upcoming task deadline alerts',
    description: 'Highlight tasks due today or soon in the topbar.',
  },
  {
    key: 'weeklySummary',
    label: 'Weekly study goal summary',
    description: 'Track weekly progress against your target study hours.',
  },
]

export function StudyPreferencesForm({ user, onSave }) {
  const [formData, setFormData] = useState(() => buildPreferencesState(user))
  const [errors, setErrors] = useState({})
  const [savedNotice, setSavedNotice] = useState('')

  const handleNumberChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (savedNotice) setSavedNotice('')
  }

  const handleToggle = (key) => {
    setFormData((prev) => ({ ...prev, [key]: !prev[key] }))
    if (savedNotice) setSavedNotice('')
  }

  const handleReset = () => {
    setFormData(buildPreferencesState(user))
    setErrors({})
    setSavedNotice('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (Number(formData.dailyHours) < 1 || Number(formData.dailyHours) > 16) {
      nextErrors.dailyHours = 'Enter 1 to 16 hours.'
    }
    if (Number(formData.weeklyHours) < 1 || Number(formData.weeklyHours) > 100) {
      nextErrors.weeklyHours = 'Enter 1 to 100 hours.'
    }
    if (Number(formData.focusMinutes) < 5 || Number(formData.focusMinutes) > 120) {
      nextErrors.focusMinutes = 'Enter 5 to 120 mins.'
    }
    if (
      Number(formData.shortBreakMinutes) < 1 ||
      Number(formData.shortBreakMinutes) > 30
    ) {
      nextErrors.shortBreakMinutes = 'Enter 1 to 30 mins.'
    }
    if (
      Number(formData.longBreakMinutes) < 5 ||
      Number(formData.longBreakMinutes) > 60
    ) {
      nextErrors.longBreakMinutes = 'Enter 5 to 60 mins.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave({
      goals: {
        dailyHours: Number(formData.dailyHours),
        weeklyHours: Number(formData.weeklyHours),
      },
      pomodoroSettings: {
        focusMinutes: Number(formData.focusMinutes),
        shortBreakMinutes: Number(formData.shortBreakMinutes),
        longBreakMinutes: Number(formData.longBreakMinutes),
      },
      notifications: {
        dailyReminder: formData.dailyReminder,
        taskDeadlines: formData.taskDeadlines,
        weeklySummary: formData.weeklySummary,
      },
    })

    setSavedNotice('Study preferences saved successfully.')
    window.setTimeout(() => setSavedNotice(''), 3500)
  }

  return (
    <Card>
      <div className="mb-5 border-b border-slate-100 pb-4">
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          Study Preferences & Timer Defaults
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
          Customize your daily/weekly study hour targets, Pomodoro intervals, and workspace alerts.
        </p>
      </div>

      {savedNotice && (
        <Alert tone="success" className="mb-4">
          {savedNotice}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Study Goals */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
            <Target className="h-4 w-4 text-indigo-500" />
            Study Hour Targets
          </h4>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="Daily Goal (hours)"
              name="dailyHours"
              type="number"
              min="1"
              max="16"
              value={formData.dailyHours}
              onChange={handleNumberChange}
              error={errors.dailyHours}
            />
            <FormInput
              label="Weekly Goal (hours)"
              name="weeklyHours"
              type="number"
              min="1"
              max="100"
              value={formData.weeklyHours}
              onChange={handleNumberChange}
              error={errors.weeklyHours}
            />
          </div>
        </div>

        {/* Pomodoro Defaults */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
            <Timer className="h-4 w-4 text-violet-500" />
            Pomodoro Defaults
          </h4>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormInput
              label="Focus (mins)"
              name="focusMinutes"
              type="number"
              min="5"
              max="120"
              value={formData.focusMinutes}
              onChange={handleNumberChange}
              error={errors.focusMinutes}
            />
            <FormInput
              label="Short Break (mins)"
              name="shortBreakMinutes"
              type="number"
              min="1"
              max="30"
              value={formData.shortBreakMinutes}
              onChange={handleNumberChange}
              error={errors.shortBreakMinutes}
            />
            <FormInput
              label="Long Break (mins)"
              name="longBreakMinutes"
              type="number"
              min="5"
              max="60"
              value={formData.longBreakMinutes}
              onChange={handleNumberChange}
              error={errors.longBreakMinutes}
            />
          </div>
        </div>

        {/* Notification Toggles */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
            <Bell className="h-4 w-4 text-emerald-500" />
            Workspace Notifications
          </h4>
          <div className="space-y-2.5">
            {NOTIFICATION_TOGGLES.map((item) => {
              const checked = Boolean(formData[item.key])
              return (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 transition-colors hover:border-indigo-100 hover:bg-white"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500">{item.description}</p>
                  </div>

                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggle(item.key)}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </label>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            <Save className="h-4 w-4" />
            Save Preferences
          </Button>
        </div>
      </form>
    </Card>
  )
}
