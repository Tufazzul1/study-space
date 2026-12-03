import { Clock, Edit2, Trash2, User } from 'lucide-react'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Card } from '../common/Card'
import { ProgressBar } from '../common/ProgressBar'

export function SubjectCard({
  subject,
  loggedMinutes = 0,
  pendingTasksCount = 0,
  onEdit,
  onDelete,
}) {
  const theme = getSubjectColorTheme(subject.color)
  const progress =
    subject.targetTopics > 0
      ? Math.min(
          100,
          Math.round((subject.completedTopics / subject.targetTopics) * 100),
        )
      : 0

  return (
    <Card className="group flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      <div>
        {/* Top color strip & actions */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${theme.dot}`} />
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-bold ${theme.softBg} ${theme.softText}`}
            >
              {subject.code}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(subject)}
              aria-label={`Edit ${subject.name}`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(subject)}
              aria-label={`Delete ${subject.name}`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Title & Instructor */}
        <h3 className="mt-3 text-base font-bold text-slate-900">
          {subject.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <User className="h-3.5 w-3.5" />
          {subject.instructor || 'Instructor TBA'} &middot; {subject.credits} Credits
        </p>

        {subject.description && (
          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {subject.description}
          </p>
        )}
      </div>

      {/* Metrics & Progress */}
      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600">
            Topics ({subject.completedTopics}/{subject.targetTopics})
          </span>
          <span className="font-bold text-slate-900">{progress}%</span>
        </div>

        <ProgressBar value={progress} color={subject.color} />

        <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {formatMinutesToDuration(loggedMinutes)} / {subject.weeklyGoalHours}h target
          </span>
          <span className="font-medium text-slate-600">
            {pendingTasksCount} pending {pendingTasksCount === 1 ? 'task' : 'tasks'}
          </span>
        </div>
      </div>
    </Card>
  )
}
