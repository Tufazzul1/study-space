import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
} from 'lucide-react'
import { formatDisplayDate } from '../../utils/dateUtils'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'
import { EVENT_TYPE_CONFIG } from './calendarData'

export function SelectedDatePanel({
  selectedDate,
  todayISO,
  items = [],
  subjects = [],
  onToggleTask,
}) {
  const isToday = selectedDate === todayISO
  const [year, month, day] = selectedDate.split('-').map(Number)
  const dateObj = new Date(year, month - 1, day)
  const weekdayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' })

  const getSubject = (subjectId) =>
    subjects.find((subject) => subject.id === subjectId) || null

  return (
    <Card className="flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase">
              {weekdayName}
            </p>
            {isToday && <Badge tone="indigo">Today</Badge>}
          </div>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            {formatDisplayDate(selectedDate)}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {items.length}{' '}
            {items.length === 1 ? 'scheduled item' : 'scheduled items'}
          </p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <CalendarDays className="h-5 w-5" />
        </div>
      </div>

      {/* Selected Date Items List */}
      {items.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No events on this date"
          description="Select a highlighted date on the calendar to inspect study tasks, exams, or deadlines."
          className="mt-4 border-slate-100 bg-slate-50/50 py-10"
        />
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => {
            const typeCfg =
              EVENT_TYPE_CONFIG[item.category] || EVENT_TYPE_CONFIG.task
            const subject = getSubject(item.subjectId)
            const subjectTheme = getSubjectColorTheme(subject?.color)
            const isTask = item.category === 'task'
            const isCompleted = isTask && item.status === 'completed'

            return (
              <li
                key={item.id}
                className={`rounded-xl border p-3.5 transition-all ${
                  isCompleted
                    ? 'border-slate-200/70 bg-slate-50/60'
                    : 'border-slate-200/90 bg-slate-50/40 hover:border-indigo-200 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex min-w-0 items-start gap-2.5">
                    {isTask ? (
                      <button
                        type="button"
                        onClick={() => onToggleTask?.(item.rawId || item.id)}
                        aria-label={
                          isCompleted
                            ? `Mark "${item.title}" as pending`
                            : `Mark "${item.title}" as completed`
                        }
                        className="mt-0.5 shrink-0 text-slate-400 transition-colors hover:text-emerald-600 cursor-pointer"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                        ) : (
                          <Circle className="h-4.5 w-4.5" />
                        )}
                      </button>
                    ) : (
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${typeCfg.dot}`}
                      />
                    )}

                    <div className="min-w-0">
                      <p
                        className={`text-sm font-bold ${
                          isCompleted
                            ? 'text-slate-400 line-through'
                            : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </p>

                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${typeCfg.badge}`}
                        >
                          {typeCfg.label}
                        </span>

                        {subject && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${subjectTheme.softBg} ${subjectTheme.softText}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${subjectTheme.dot}`}
                            />
                            {subject.code}
                          </span>
                        )}

                        {isTask && item.priority && (
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-600">
                            {item.priority}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {item.description && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                )}

                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                  {item.timeLabel && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {item.timeLabel}
                    </span>
                  )}

                  {isTask && item.estimatedMinutes > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {formatMinutesToDuration(item.estimatedMinutes)} est.
                    </span>
                  )}

                  {item.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {item.location}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
