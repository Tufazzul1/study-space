import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from 'lucide-react'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { HeroIllustration } from './HeroIllustration'

const HERO_HIGHLIGHTS = [
  'Subject-based planning',
  'Built-in Pomodoro timer',
  'Visual progress & streaks',
]

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-white pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      {/* Subtle decorative radial glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-3xl -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-200/35 via-violet-200/35 to-purple-100/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <Badge tone="indigo" icon={Sparkles}>
              Built for Focused Students
            </Badge>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Organize Your Studies.{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Master Every Semester.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
              Study Space brings your subjects, assignments, focus timer, study calendar, and progress analytics together in one calm, structured student workspace.
            </p>

            {/* Primary & secondary CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
              <Button to="/register" variant="primary" size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="#how-it-works"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <PlayCircle className="h-4 w-4 text-indigo-600" />
                See How It Works
              </Button>
            </div>

            {/* Quick benefits row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 lg:justify-start">
              {HERO_HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right visual column */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}
