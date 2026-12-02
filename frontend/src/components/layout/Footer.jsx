import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'
import { BrandLogo } from '../common/BrandLogo'

const EXPLORE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Study Space', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
]

const FEATURE_LINKS = [
  { label: 'Task Management', href: '#features' },
  { label: 'Study Timer', href: '#features' },
  { label: 'Subject Organizer', href: '#features' },
  { label: 'Progress Analytics', href: '#features' },
  { label: 'Calendar & Deadlines', href: '#features' },
]

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" aria-label="Study Space Home">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A calm, structured academic workspace designed to help students organize subjects, finish tasks on time, and build consistent study habits.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-indigo-300">
              <GraduationCap className="h-3.5 w-3.5" />
              Built for University & College Students
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Tools */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Study Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FEATURE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Get Started
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/login"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Student Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Create Free Account
                </Link>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Explore Workspace
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {CURRENT_YEAR} Study Space. All rights reserved.</p>
          <p>Focused planning for calmer semesters.</p>
        </div>
      </div>
    </footer>
  )
}
