import { useMemo, useState } from 'react'
import { Calendar, Clock, History, Sparkles, Timer } from 'lucide-react'
import { getFriendlyDateLabel } from '../../utils/dateUtils'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'

const MODE_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'pomodoro', label: 'Pomodoro' },
  { id: 'stopwatch', label: 'Stopwatch' },
  { id: 'manual', label: 'Manual' },
]

const MODE_BADGE_STYLES = {
  pomodoro: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  stopwatch: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  manual: 'bg-slate-100 text-slate-700 border-slate-200',
}

export function SessionHistoryList({ sessions = [], subjects = [] }) {
  const [modeFilter, setModeFilter] = useState('all')
  const [subjectFilter, setSubjectFilter] = useState('all')

  const subjectMap = useMemo(() => {
    const map = new Map()
    subjects.forEach((subject) => map.set(subject.id, subject))
    return map
  }, [subjects])

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      if (modeFilter !== 'all' && session.mode !== modeFilter) return false
      if (subjectFilter !== 'all' && session.subjectId !== subjectFilter) {
        return false
      }
      return true
    })
  }, [sessions, modeFilter, subjectFilter])

  const filteredTotalMinutes = useMemo(
    () =>
      filteredSessions.reduce(
        (sum, session) => sum + (Number(session.durationMinutes) || 0),
        0,
      ),
    [filteredSessions],
  )

  return (
    <Card>
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <History className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              Study History
            </h3>
            <p className="text-xs text-slate-500">
              {filteredSessions.length}{' '}
              {filteredSessions.length === 1 ? 'session' : 'sessions'} &middot;{' '}
              {formatMinutesToDuration(filteredTotalMinutes)} total duration
            </p>
          </div>
        </div>

        {/* Subject filter */}
        <select
          aria-label="Filter study history by subject"
          value={subjectFilter}
          onChange={(event) => setSubjectFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
        >
          <option value="all">All Subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.code} — {subject.name}
            </option>
          ))}
        </select>
      </div>

      {/* Mode filter tabs */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {MODE_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setModeFilter(option.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              modeFilter === option.id
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Session rows */}
      {filteredSessions.length === 0 ? (
        <EmptyState
          icon={Timer}
          title="No matching study sessions"
          description="Start the timer above or adjust your filters to view logged study sessions."
          className="mt-4 border-slate-100 bg-slate-50/50 py-10"
        />
      ) : (
        <ul className="mt-4 space-y-3">
          {filteredSessions.map((session) => {
            const subject = subjectMap.get(session.subjectId) || null
            const theme = getSubjectColorTheme(subject?.color)

            return (
              <li
                key={session.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:border-indigo-100 hover:bg-white sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {subject ? (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${theme.softBg} ${theme.softText}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                        {subject.code} &middot; {subject.name}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                        General Study
                      </span>
                    )}

                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        MODE_BADGE_STYLES[session.mode] || MODE_BADGE_STYLES.manual
                      }`}
                    >
                      {session.mode}
                    </span>
                  </div>

                  {session.notes && (
                    <p className="text-sm font-medium text-slate-800">
                      {session.notes}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {getFriendlyDateLabel(session.date)}
                      {session.startTime ? ` · ${session.startTime}` : ''}
                    </span>

                    {session.focusRating && (
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                        Focus {session.focusRating}/5
                      </span>
                    )}
                  </div>
                </div>

                {/* Duration pill */}
                <div className="flex shrink-0 items-center justify-between border-t border-slate-200/60 pt-2.5 sm:justify-end sm:border-t-0 sm:pt-0">
                  <span className="text-xs font-medium text-slate-500 sm:hidden">
                    Duration
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-sm font-bold text-indigo-700 tabular-nums">
                    <Clock className="h-3.5 w-3.5" />
                    {formatMinutesToDuration(session.durationMinutes)}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
