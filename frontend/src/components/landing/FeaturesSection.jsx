import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckSquare,
  Flame,
  LayoutGrid,
  Timer,
} from 'lucide-react'
import { SectionHeader } from '../common/SectionHeader'

const FEATURES = [
  {
    icon: CheckSquare,
    title: 'Task Management',
    description:
      'Break assignments into clear study tasks with priority levels, due dates, subject tags, and one-click completion tracking.',
    iconBg: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
    badge: 'Stay on top of deadlines',
  },
  {
    icon: Timer,
    title: 'Study Timer',
    description:
      'Focus deeply using Pomodoro cycles or a live stopwatch, link sessions directly to a subject, and save notes after every session.',
    iconBg: 'bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white',
    badge: 'Pomodoro & Stopwatch',
  },
  {
    icon: BookOpen,
    title: 'Subject Management',
    description:
      'Organize all your semester courses with color labels, instructor details, weekly target hours, and topic completion progress.',
    iconBg: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white',
    badge: 'Course-level clarity',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description:
      'Visualize weekly study hours, see how time is split across subjects, and spot your most productive days with clean charts.',
    iconBg: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
    badge: 'Visual insights',
  },
  {
    icon: CalendarDays,
    title: 'Calendar & Scheduling',
    description:
      'Schedule dedicated study blocks alongside upcoming exams, lectures, and assignment deadlines in one unified academic calendar.',
    iconBg: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white',
    badge: 'Plan ahead effortlessly',
  },
  {
    icon: Flame,
    title: 'Streaks & Smart Tips',
    description:
      'Build lasting daily study momentum with streak tracking, goal progress rings, and smart study recommendations on your dashboard.',
    iconBg: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
    badge: 'Consistent habits',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Powerful Features"
          eyebrowIcon={LayoutGrid}
          title="Everything you need to study smarter"
          description="Every tool inside Study Space works together so you spend less time organizing and more time actually learning."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${feature.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-10 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-20 group-hover:bg-indigo-500" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
