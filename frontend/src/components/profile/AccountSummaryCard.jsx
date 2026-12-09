import { BookOpen, CheckCircle2, Clock, Mail, ShieldCheck } from 'lucide-react'
import { Avatar } from '../common/Avatar'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { formatMinutesToDuration } from '../../utils/formatTime'

export function AccountSummaryCard({ user, stats, sessionsCount = 0 }) {
  const displayName = user?.name?.trim() || 'Student'
  const displayEmail = user?.email?.trim() || 'No email available'
  const displayLevel = user?.academicLevel?.trim() || 'Academic level not set'
  const displayMajor = user?.major?.trim() || 'Major not specified'
  const displayUniversity = user?.university?.trim() || 'Institution not specified'

  return (
    <Card padding="p-0" className="overflow-hidden">
      {/* Edge-to-edge dark gradient banner */}
      <div className="h-24 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-800 sm:h-28" />

      <div className="px-5 pb-6 sm:px-6">
        {/* Profile Header: Avatar overlaps bottom-left banner edge; text stays cleanly below */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
            <Avatar
              initials={user?.avatarInitials || 'ST'}
              name={displayName}
              size="xl"
              className="relative z-10 -mt-10 ring-4 ring-white shadow-md sm:-mt-11"
            />

            <div className="min-w-0 sm:pt-3">
              <h2 className="truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {displayName}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="truncate">{displayEmail}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:pt-3.5">
            <Badge tone="indigo" icon={ShieldCheck}>
              Local Account
            </Badge>
            {user?.id && (
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                ID: {user.id}
              </span>
            )}
          </div>
        </div>

        {/* Academic metadata + real account activity */}
        <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Academic Info
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">{displayLevel}</p>
            <p className="truncate text-xs text-slate-500">{displayMajor}</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Institution
            </p>
            <p className="mt-1 truncate text-sm font-bold text-slate-900">
              {displayUniversity}
            </p>
            <p className="text-xs text-slate-500">Personal Workspace</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
              Subjects & Tasks
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {stats?.totalSubjects ?? 0} Subjects
            </p>
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              {stats?.completedTasksCount ?? 0} completed tasks
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              <Clock className="h-3.5 w-3.5 text-violet-500" />
              Logged Study
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {formatMinutesToDuration(stats?.totalStudyMinutes ?? 0)}
            </p>
            <p className="text-xs text-slate-500">
              {sessionsCount} total {sessionsCount === 1 ? 'session' : 'sessions'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
