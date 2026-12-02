import { Compass, Layers, ShieldCheck, Target } from 'lucide-react'
import { SectionHeader } from '../common/SectionHeader'

const PILLARS = [
  {
    icon: Layers,
    title: 'One Calm Academic Hub',
    description:
      'Replace scattered sticky notes, spreadsheets, and reminders with one structured space organized around your actual courses.',
  },
  {
    icon: Target,
    title: 'Actionable Daily Focus',
    description:
      'Know exactly what to study next with priority tasks, upcoming deadlines, and built-in focus timers that log your effort automatically.',
  },
  {
    icon: ShieldCheck,
    title: 'Private Personal Workspace',
    description:
      'Every student gets their own private dashboard, custom study goals, and personal progress history across the entire semester.',
  },
]

const CLARITY_METRICS = [
  { label: 'Weekly Study Plan', value: 'Structured by Subject', accent: 'text-indigo-600' },
  { label: 'Focus Tracking', value: 'Pomodoro + Stopwatch', accent: 'text-violet-600' },
  { label: 'Deadline Visibility', value: 'Tasks + Exam Calendar', accent: 'text-emerald-600' },
  { label: 'Progress Feedback', value: 'Hours, Streaks & Goals', accent: 'text-amber-600' },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-slate-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left story & pillars */}
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow="About Study Space"
              eyebrowIcon={Compass}
              title="Designed around how real students actually study."
              description="Most productivity apps feel either too messy or overly complex. Study Space keeps your academic workflow simple, visual, and motivating from week one to finals."
            />

            <div className="mt-10 space-y-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all duration-200 hover:border-indigo-100 hover:bg-indigo-50/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-xs ring-1 ring-slate-200/70 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right visual academic balance card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 p-6 shadow-lg shadow-slate-200/50 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-3.5 py-1 text-xs font-semibold text-white">
                Why Students Switch
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                From Last-Minute Cramming to Steady Weekly Momentum
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                When your subjects, study hours, and deadlines live side by side, it becomes easy to spot what needs attention early.
              </p>

              <div className="mt-6 grid gap-3">
                {CLARITY_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white px-4 py-3 shadow-2xs"
                  >
                    <span className="text-xs font-medium text-slate-500">
                      {metric.label}
                    </span>
                    <span className={`text-xs font-bold sm:text-sm ${metric.accent}`}>
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
