import { Calendar, CheckCircle2, Circle, Clock, Edit2, Trash2 } from 'lucide-react'
import { getFriendlyDateLabel } from '../../utils/dateUtils'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'

const PRIORITY_STYLES = {
  high: 'border-rose-200 bg-rose-50 text-rose-700',
  medium: 'border-amber-200 bg-amber-50 text-amber-700',
  low: 'border-slate-200 bg-slate-100 text-slate-600',
}

const STATUS_STYLES = {
  completed: 'bg-emerald-50 text-emerald-700',
  'in-progress': 'bg-indigo-50 text-indigo-700',
  pending: 'bg-slate-100 text-slate-600',
}

const STATUS_LABELS = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  pending: 'Pending',
}

export function TaskItem({ task, subject, onToggleStatus, onEdit, onDelete }) {
  const isCompleted = task.status === 'completed'
  const subjectTheme = getSubjectColorTheme(subject?.color)

  return (
    <div
      className={`flex flex-col justify-between gap-4 rounded-2xl border bg-white p-4 shadow-xs transition-all duration-200 sm:flex-row sm:items-center sm:p-5 ${
        isCompleted
          ? 'border-slate-200/70 bg-slate-50/50'
          : 'border-slate-200/90 hover:border-indigo-200 hover:shadow-md'
      }`}
    >
      {/* Left: Completion toggle + details */}
      <div className="flex min-w-0 items-start gap-3.5">
        <button
          type="button"
          onClick={() => onToggleStatus(task.id)}
          aria-label={
            isCompleted
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          className="mt-0.5 shrink-0 text-slate-400 transition-colors hover:text-emerald-600 cursor-pointer"
        >
          {isCompleted ? (
            <CheckCircle2 className="h-5.5 w-5.5 text-emerald-500" />
          ) : (
            <Circle className="h-5.5 w-5.5" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`text-sm font-bold sm:text-base ${
                isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                STATUS_STYLES[task.status] || STATUS_STYLES.pending
              }`}
            >
              {STATUS_LABELS[task.status] || 'Pending'}
            </span>
          </div>

          {task.description && (
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              {task.description}
            </p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
            {subject && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${subjectTheme.softBg} ${subjectTheme.softText}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${subjectTheme.dot}`} />
                {subject.code} &middot; {subject.name}
              </span>
            )}

            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Due {getFriendlyDateLabel(task.dueDate)}
            </span>

            {task.estimatedMinutes > 0 && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {formatMinutesToDuration(task.estimatedMinutes)} est.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: Priority badge & Edit/Delete */}
      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:shrink-0 sm:justify-end sm:border-t-0 sm:pt-0">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
            PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium
          }`}
        >
          {task.priority} priority
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit "${task.title}"`}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            aria-label={`Delete "${task.title}"`}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
