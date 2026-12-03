import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import { useStudyData } from '../../hooks/useStudyData'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'
import { ProgressBar } from '../common/ProgressBar'

export function SubjectsOverviewCard() {
  const { subjects, sessions } = useStudyData()

  const getLoggedMinutes = (subjectId) =>
    sessions
      .filter((session) => session.subjectId === subjectId)
      .reduce((sum, session) => sum + (Number(session.durationMinutes) || 0), 0)

  const displayedSubjects = subjects.slice(0, 5)

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            My Subjects
          </h2>
          <p className="text-xs text-slate-500">
            Progress across your active semester courses.
          </p>
        </div>

        <Link
          to="/subjects"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Manage
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {displayedSubjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects yet"
          description="Add your courses to start tracking study hours and topic progress."
          className="py-8"
        />
      ) : (
        <div className="space-y-4">
          {displayedSubjects.map((subject) => {
            const theme = getSubjectColorTheme(subject.color)
            const loggedMinutes = getLoggedMinutes(subject.id)
            const progress =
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
                className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${theme.dot}`}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {subject.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {subject.code} &middot;{' '}
                        {formatMinutesToDuration(loggedMinutes)} logged /{' '}
                        {subject.weeklyGoalHours}h target
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-slate-700">
                    {progress}%
                  </span>
                </div>

                <ProgressBar value={progress} color={subject.color} size="sm" />
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}
