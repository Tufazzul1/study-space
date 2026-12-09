import { PieChart as PieChartIcon } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { Card } from '../common/Card'
import { EmptyState } from '../common/EmptyState'

function DistributionTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null
  const item = payload[0].payload

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-lg">
      <p className="text-xs font-bold text-slate-900">{item.name}</p>
      <p className="mt-0.5 text-xs font-semibold text-indigo-600">
        {formatMinutesToDuration(item.minutes)} ({item.percentage}%)
      </p>
    </div>
  )
}

export function SubjectDistributionChart({ distribution = [] }) {
  return (
    <Card>
      <div className="mb-5">
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          Subject-Wise Study Time
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          How your logged study minutes are distributed across courses
        </p>
      </div>

      {distribution.length === 0 ? (
        <EmptyState
          icon={PieChartIcon}
          title="No subject study data yet"
          description="Log study sessions linked to your subjects to visualize how you divide your study time."
          className="py-10"
        />
      ) : (
        <div className="grid items-center gap-6 sm:grid-cols-12">
          <div className="h-56 w-full sm:col-span-5">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distribution}
                  dataKey="minutes"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {distribution.map((entry) => (
                    <Cell key={entry.id} fill={entry.hexColor} />
                  ))}
                </Pie>
                <Tooltip content={<DistributionTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="space-y-2.5 sm:col-span-7">
            {distribution.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: item.hexColor }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-800 sm:text-sm">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.code}</p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs font-bold text-slate-900">
                    {formatMinutesToDuration(item.minutes)}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    {item.percentage}%
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  )
}
