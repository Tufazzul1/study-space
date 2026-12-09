import { Lightbulb, Sparkles, TrendingUp } from 'lucide-react'
import { Card } from '../common/Card'

const TONE_MAP = {
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  rose: 'bg-rose-50 text-rose-600 border-rose-100',
  violet: 'bg-violet-50 text-violet-600 border-violet-100',
}

export function PerformanceInsightsCard({ insights = [] }) {
  return (
    <Card>
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
            Performance Insights
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Observations generated directly from your subjects, tasks, and sessions
          </p>
        </div>

        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Sparkles className="h-4.5 w-4.5" />
        </span>
      </div>

      {insights.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500">
          <Lightbulb className="mx-auto mb-2 h-5 w-5 text-slate-400" />
          Add subjects, tasks, or study sessions to see tailored study insights.
        </div>
      ) : (
        <ul className="space-y-3">
          {insights.map((insight) => (
            <li
              key={insight.id}
              className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5"
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                  TONE_MAP[insight.tone] || TONE_MAP.indigo
                }`}
              >
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {insight.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {insight.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
