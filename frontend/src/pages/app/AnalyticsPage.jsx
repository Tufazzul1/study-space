import { useMemo } from 'react'
import { BarChart3, CheckCircle2, Clock, Flame, Layers, Plus, Timer } from 'lucide-react'
import { PerformanceInsightsCard } from '../../components/analytics/PerformanceInsightsCard'
import { StudyProgressOverview } from '../../components/analytics/StudyProgressOverview'
import { SubjectDistributionChart } from '../../components/analytics/SubjectDistributionChart'
import { WeeklyActivityChart } from '../../components/analytics/WeeklyActivityChart'
import { Button } from '../../components/common/Button'
import { EmptyState } from '../../components/common/EmptyState'
import { StatCard } from '../../components/dashboard/StatCard'
import { useAuth } from '../../hooks/useAuth'
import { useStudyData } from '../../hooks/useStudyData'
import {
  buildPerformanceInsights,
  buildSubjectDistribution,
  buildTaskBreakdown,
  buildWeeklyStudyActivity,
  calculateStudyStreak,
} from '../../utils/analyticsUtils'
import { formatMinutesToDuration } from '../../utils/formatTime'

export function AnalyticsPage() {
  const { user } = useAuth()
  const { subjects, tasks, sessions, stats } = useStudyData()

  const dailyGoalHours = Number(user?.goals?.dailyHours) || 0
  const weeklyGoalHours = Number(user?.goals?.weeklyHours) || 0

  const streakInfo = useMemo(() => calculateStudyStreak(sessions), [sessions])

  const weeklyActivity = useMemo(
    () => buildWeeklyStudyActivity(sessions),
    [sessions],
  )

  const subjectDistribution = useMemo(
    () => buildSubjectDistribution(sessions, subjects),
    [sessions, subjects],
  )

  const taskBreakdown = useMemo(() => buildTaskBreakdown(tasks), [tasks])

  const insights = useMemo(
    () =>
      buildPerformanceInsights({
        sessions,
        weeklyActivity,
        subjectDistribution,
        taskBreakdown,
        streakInfo,
        weeklyGoalHours,
      }),
    [
      sessions,
      weeklyActivity,
      subjectDistribution,
      taskBreakdown,
      streakInfo,
      weeklyGoalHours,
    ],
  )

  const averageSessionMinutes =
    sessions.length > 0
      ? Math.round(stats.totalStudyMinutes / sessions.length)
      : 0

  const hasAnyWorkspaceData =
    subjects.length > 0 || tasks.length > 0 || sessions.length > 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Progress Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Track your real study time, subject distribution, task completion, and consistency.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button to="/sessions" variant="outline" size="sm">
            <Timer className="h-4 w-4" />
            Log Study Session
          </Button>
          <Button to="/tasks" variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            View Tasks
          </Button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <section
        aria-label="Analytics Summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total Study Time"
          value={formatMinutesToDuration(stats.totalStudyMinutes)}
          helper={`Today: ${formatMinutesToDuration(stats.todayStudyMinutes)}`}
          icon={Clock}
          tone="indigo"
        />

        <StatCard
          label="Total Study Sessions"
          value={sessions.length}
          helper={
            sessions.length > 0
              ? `Avg ${formatMinutesToDuration(averageSessionMinutes)} per session`
              : 'No sessions logged yet'
          }
          icon={Layers}
          tone="violet"
        />

        <StatCard
          label="Completed Tasks"
          value={taskBreakdown.completed}
          helper={
            taskBreakdown.total > 0
              ? `${taskBreakdown.completionRate}% of ${taskBreakdown.total} total tasks`
              : 'No tasks created yet'
          }
          icon={CheckCircle2}
          tone="emerald"
        />

        <StatCard
          label="Current Study Streak"
          value={`${streakInfo.currentStreakDays} ${
            streakInfo.currentStreakDays === 1 ? 'Day' : 'Days'
          }`}
          helper={
            streakInfo.currentStreakDays === 0
              ? 'Log a session to begin your streak'
              : streakInfo.studiedToday
                ? 'Active today—great consistency!'
                : 'Study today to extend your streak'
          }
          icon={Flame}
          tone="amber"
        />
      </section>

      {!hasAnyWorkspaceData ? (
        <EmptyState
          icon={BarChart3}
          title="Your analytics workspace is ready"
          description="You haven't added any subjects, tasks, or study sessions yet. Start adding your coursework or log a focus sprint to see charts and insights."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button to="/subjects" variant="outline" size="sm">
                Add Subjects
              </Button>
              <Button to="/sessions" variant="primary" size="sm">
                Start Study Session
              </Button>
            </div>
          }
        />
      ) : (
        <>
          {/* Charts Row */}
          <section className="grid gap-6 lg:grid-cols-2">
            <WeeklyActivityChart
              data={weeklyActivity}
              dailyGoalHours={dailyGoalHours}
            />
            <SubjectDistributionChart distribution={subjectDistribution} />
          </section>

          {/* Progress Overview & Insights Row */}
          <section className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <StudyProgressOverview
                subjects={subjects}
                sessions={sessions}
                taskBreakdown={taskBreakdown}
              />
            </div>

            <div className="lg:col-span-5">
              <PerformanceInsightsCard insights={insights} />
            </div>
          </section>
        </>
      )}
    </div>
  )
}
