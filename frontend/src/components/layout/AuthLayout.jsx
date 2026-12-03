import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import { BrandLogo } from '../common/BrandLogo'

const WORKSPACE_HIGHLIGHTS = [
  'Private student workspace tailored to your courses',
  'Built-in Pomodoro timer & study session history',
  'Visual weekly progress charts and study streaks',
]

export function AuthLayout({
  title,
  subtitle,
  children,
  footerPrompt,
  footerLinkLabel,
  footerLinkTo,
  sideHeading = 'Your calm academic workspace awaits.',
  sideDescription = 'Plan subjects, finish assignments on time, and see your weekly study progress grow in one structured place.',
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-96 bg-gradient-to-b from-indigo-50/90 via-violet-50/30 to-transparent"
        aria-hidden="true"
      />

      {/* Top minimal navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Study Space Home" className="focus:outline-none">
          <BrandLogo />
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-white hover:text-indigo-600 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </header>

      {/* Main centered split container */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pt-2 pb-12 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-5xl items-stretch overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-indigo-950/10 lg:grid-cols-12">
          {/* Left visual academic side panel (desktop) */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-slate-900 p-9 text-white lg:col-span-5 lg:flex">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200">
                <Sparkles className="h-3.5 w-3.5" />
                Student Productivity Hub
              </span>

              <h2 className="mt-6 text-2xl font-bold leading-snug text-white">
                {sideHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {sideDescription}
              </p>

              <ul className="mt-8 space-y-3.5">
                {WORKSPACE_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-10 rounded-2xl border border-slate-800 bg-slate-800/60 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
                <ShieldCheck className="h-4 w-4" />
                Isolated Student Data
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Your subjects, tasks, study sessions, and schedule stay private to your own account.
              </p>
            </div>
          </aside>

          {/* Right form column */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-7">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
                )}
              </div>

              {children}

              {footerPrompt && (
                <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
                  {footerPrompt}{' '}
                  <Link
                    to={footerLinkTo}
                    className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700 hover:underline"
                  >
                    {footerLinkLabel}
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
