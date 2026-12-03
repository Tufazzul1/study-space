import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Circle, ListTodo } from 'lucide-react'
import { useStudyData } from '../../hooks/useStudyData'
import { getFriendlyDateLabel } from '../../utils/dateUtils'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

const PRIORITY_BADGE = {
  high: 'bg-rose-50 text-rose-700 border-rose-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low: 'bg-slate-100 text-slate-600 border-slate-200',
}

export function PriorityTasksCard() {
  const { tasks, getSubjectById, toggleTaskStatus } = useStudyData()

  const priorityTasks = [...tasks]
    .filter((task) => task.status !== 'completed')
    .sort((a, b) => {
      const priorityDiff =
        (PRIORITY_ORDER[a.priority] ?? 2) - (PRIORITY_ORDER[b.priority] ?? 2)
      if (priorityDiff !== 0) return priorityDiff
      return (a.dueDate || '').localeCompare(b.dueDate || '')
    })
    .slice(0, 5)

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            Priority Tasks
          </h2>
          <p className="text-xs text-slate-500">
            Focus on your highest-priority pending tasks first.
          </p>
        </div>

        <Link
          to="/tasks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {priorityTasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="No pending tasks"
          description="All caught up! Add a new study task to plan your next session."
          className="py-8"
        />
      ) : (
        <ul className="space-y-2.5">
          {priorityTasks.map((task) => {
            const subject = getSubjectById(task.subjectId)
            const subjectTheme = getSubjectColorTheme(subject?.color)

            return (
              <li
                key={task.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3 transition-colors hover:border-indigo-100 hover:bg-white"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleTaskStatus(task.id)}
                    aria-label={`Mark "${task.title}" as completed`}
                    className="mt-0.5 text-slate-400 transition-colors hover:text-emerald-600 cursor-pointer"
                  >
                    {task.status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {task.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      {subject && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${subjectTheme.softBg} ${subjectTheme.softText}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${subjectTheme.dot}`}
                          />
                          {subject.code}
                        </span>
                      )}
                      <span>Due {getFriendlyDateLabel(task.dueDate)}</span>
                    </div>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                    PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.medium
                  }`}
                >
                  {task.priority}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
