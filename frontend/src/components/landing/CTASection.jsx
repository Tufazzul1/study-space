import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../common/Button'

export function CTASection() {
  return (
    <section className="bg-white pb-20 pt-6 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-6 py-14 text-center shadow-2xl shadow-indigo-900/15 sm:px-12 sm:py-16">
          {/* Decorative glow circles */}
          <div
            className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-indigo-100 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Start Your Best Semester Today
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to build calmer, more consistent study habits?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-indigo-100 sm:text-lg">
              Create your personal Study Space workspace to organize subjects, track study hours, and stay ahead of every deadline.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button to="/register" variant="white" size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                to="/login"
                variant="white-outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Login to Workspace
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
