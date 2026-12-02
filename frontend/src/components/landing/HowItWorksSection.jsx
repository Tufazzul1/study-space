import { BookPlus, ListChecks, Route, TrendingUp } from 'lucide-react'
import { SectionHeader } from '../common/SectionHeader'

const STEPS = [
  {
    number: '01',
    icon: BookPlus,
    title: 'Set Up Your Subjects',
    description:
      'Create your free student account and add your current courses along with weekly hour goals.',
  },
  {
    number: '02',
    icon: ListChecks,
    title: 'Plan Tasks & Focus Sessions',
    description:
      'Add upcoming assignments, schedule study blocks on your calendar, and start the focus timer when you study.',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Track Progress & Streaks',
    description:
      'Watch your study hours, completed tasks, and daily streak grow across clear weekly analytics charts.',
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          eyebrowIcon={Route}
          title="Get organized in three simple steps"
          description="No steep learning curve. Set up your study workspace in under two minutes and start tracking right away."
        />

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* Connecting line on desktop */}
          <div
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-indigo-100 via-violet-200 to-indigo-100 md:block"
            aria-hidden="true"
          />

          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-slate-50/50 p-7 text-center transition-all duration-200 hover:border-indigo-200 hover:bg-white hover:shadow-md"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/20">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
