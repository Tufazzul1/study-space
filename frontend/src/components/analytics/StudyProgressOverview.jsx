import { BookOpen, CheckCircle2 } from 'lucide-react'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'
import { ProgressBar } from '../common/ProgressBar'

export function StudyProgressOverview({
  subjects = [],
  sessions = [],
  taskBreakdown,
}) {
  const getSubjectMinutes = (subjectId) =>
    sessions
      .filter((session) => session.subjectId === subjectId)
      .reduce((sum, session) => sum + (Number(session.durationMinutes) || 0), 0)

  return (
    <Card>
      <div className="mb-5">
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          Study Progress Overview
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Task completion and course topic progress calculated from your workspace
        </p>
      </div>

      {subjects.length === 0 && taskBreakdown.total === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No progress data yet"
          description="Add subjects and tasks to monitor syllabus completion and assignment progress."
          className="py-10"
        />
      ) : (
        <div className="space-y-6">
          {/* Task Completion Overview */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-800 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Overall Task Completion
              </span>
              <span className="text-xs font-bold text-slate-900">
                {taskBreakdown.completionRate}% ({taskBreakdown.completed}/{taskBreakdown.total})
              </span>
            </div>
            <ProgressBar
              value={taskBreakdown.completionRate}
              color="emerald"
              size="md"
            />
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-medium text-slate-600">
              <span>Completed: {taskBreakdown.completed}</span>
              <span>In Progress: {taskBreakdown.inProgress}</span>
              <span>Pending: {taskBreakdown.pending}</span>
              {taskBreakdown.overdue > 0 && (
                <span className="font-semibold text-rose-600">
                  Overdue: {taskBreakdown.overdue}
                </span>
              )}
            </div>
          </div>

          {/* Subject-level progress */}
          {subjects.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Course Progress
              </h4>
              {subjects.map((subject) => {
                const theme = getSubjectColorTheme(subject.color)
                const loggedMinutes = getSubjectMinutes(subject.id)
                const topicProgress =
                  subject.targetTopics > 0
                    ? Math.min(
                        100,
                        Math.round(
                          (subject.completedTopics / subject.targetTopics) * 100,
                        ),
                      )
                    : 0

                return (
                  <div
                    key={subject.id}
                    className="rounded-xl border border-slate-100 bg-white p-3.5"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${theme.dot}`} />
                        <span className="text-sm font-semibold text-slate-800">
                          {subject.name}
                        </span>
                        <span className="text-xs text-slate-400">
                          ({subject.code})
                        </span>
                      </div>

                      <span className="text-xs font-semibold text-slate-600">
                        {formatMinutesToDuration(loggedMinutes)} logged &middot;{' '}
                        {topicProgress}% topics
                      </span>
                    </div>
                    <ProgressBar
                      value={topicProgress}
                      color={subject.color}
                      size="sm"
                    />
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
