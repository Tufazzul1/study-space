import { BookOpen, CheckCircle2, Clock, ListTodo, Plus } from 'lucide-react'
import { Button } from '../../components/common/Button'
import { PriorityTasksCard } from '../../components/dashboard/PriorityTasksCard'
import { QuickTimerCard } from '../../components/dashboard/QuickTimerCard'
import { StatCard } from '../../components/dashboard/StatCard'
import { SubjectsOverviewCard } from '../../components/dashboard/SubjectsOverviewCard'
import { useAuth } from '../../hooks/useAuth'
import { useStudyData } from '../../hooks/useStudyData'
import { formatMinutesToDuration } from '../../utils/formatTime'

export function DashboardPage() {
  const { user } = useAuth()
  const { stats } = useStudyData()

  const firstName = user?.name?.split(' ')[0] || 'Student'

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wider text-indigo-100 uppercase">
            Student Workspace
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {firstName}!
          </h2>
          <p className="mt-1 text-sm text-indigo-100">
            {user?.academicLevel || 'Undergraduate'} &middot;{' '}
            {user?.major || 'General Studies'} &middot; Stay consistent today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button to="/subjects" variant="white-outline" size="sm">
            <BookOpen className="h-4 w-4" />
            Subjects
          </Button>
          <Button to="/tasks" variant="white" size="sm">
            <Plus className="h-4 w-4" />
            Manage Tasks
          </Button>
        </div>
      </section>

      {/* Overview Stat Cards */}
      <section
        aria-label="Study Overview Statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total Subjects"
          value={stats.totalSubjects}
          helper="Active courses this semester"
          icon={BookOpen}
          tone="indigo"
        />
        <StatCard
          label="Pending Tasks"
          value={stats.pendingTasksCount}
          helper="Assignments waiting for focus"
          icon={ListTodo}
          tone="amber"
        />
        <StatCard
          label="Completed Tasks"
          value={stats.completedTasksCount}
          helper="Tasks finished so far"
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Study Hours"
          value={formatMinutesToDuration(stats.totalStudyMinutes)}
          helper={`Today: ${formatMinutesToDuration(stats.todayStudyMinutes)}`}
          icon={Clock}
          tone="violet"
        />
      </section>

      {/* Main Dashboard Content Grid */}
      <section className="grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <PriorityTasksCard />
          <SubjectsOverviewCard />
        </div>

        <div className="lg:col-span-5">
          <QuickTimerCard />
        </div>
      </section>
    </div>
  )
}
