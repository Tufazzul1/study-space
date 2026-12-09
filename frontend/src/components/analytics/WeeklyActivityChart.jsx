import { BarChart3 } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'

function WeeklyTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null
  const item = payload[0].payload

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg">
      <p className="text-xs font-bold text-slate-900">
        {item.dayLabel} &middot; {item.fullDateLabel}
      </p>
      <p className="mt-1 text-xs font-semibold text-indigo-600">
        {formatMinutesToDuration(item.minutes)} ({item.hours}h)
      </p>
      <p className="text-[11px] text-slate-500">
        {item.sessionsCount} {item.sessionsCount === 1 ? 'session' : 'sessions'}
      </p>
    </div>
  )
}

export function WeeklyActivityChart({ data = [], dailyGoalHours = 0 }) {
  const totalWeeklyMinutes = data.reduce((sum, day) => sum + day.minutes, 0)

  return (
    <Card>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
            Weekly Study Activity
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Study hours logged across the past 7 days
          </p>
        </div>

        <div className="rounded-xl bg-indigo-50 px-3 py-1.5 text-right">
          <span className="block text-[11px] font-medium text-indigo-600">
            7-Day Total
          </span>
          <strong className="text-sm font-bold text-indigo-950">
            {formatMinutesToDuration(totalWeeklyMinutes)}
          </strong>
        </div>
      </div>

      {totalWeeklyMinutes === 0 ? (
        <EmptyState
          icon={BarChart3}
          title="No study hours logged this week"
          description="Complete a Pomodoro or stopwatch session to see your daily study activity chart here."
          className="py-10"
        />
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="dayLabel"
                tick={{ fill: '#64748B', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#64748B', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                unit="h"
              />
              <Tooltip
                content={<WeeklyTooltip />}
                cursor={{ fill: 'rgba(79, 70, 229, 0.06)' }}
              />
              {dailyGoalHours > 0 && (
                <ReferenceLine
                  y={dailyGoalHours}
                  stroke="#10B981"
                  strokeDasharray="4 4"
                  label={{
                    value: `Goal ${dailyGoalHours}h`,
                    position: 'insideTopRight',
                    fill: '#059669',
                    fontSize: 11,
                  }}
                />
              )}
              <Bar
                dataKey="hours"
                fill="#4F46E5"
                radius={[8, 8, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}
