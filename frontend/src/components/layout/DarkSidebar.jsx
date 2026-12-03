import { Link, NavLink } from 'react-router-dom'
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  Timer,
  User,
  X,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { Avatar } from '../common/Avatar'
import { BrandLogo } from '../common/BrandLogo'

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Subjects', to: '/subjects', icon: BookOpen },
  { label: 'Tasks', to: '/tasks', icon: CheckSquare },
  { label: 'Study Sessions', to: '/sessions', icon: Timer },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Calendar', to: '/calendar', icon: CalendarDays },
  { label: 'Profile', to: '/profile', icon: User },
]

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth()

  return (
    <div className="flex h-full flex-col bg-[#0F172A] text-slate-300">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
        <Link to="/dashboard" onClick={onNavigate} aria-label="Study Space Dashboard">
          <BrandLogo variant="dark" />
        </Link>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="Workspace Navigation">
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Workspace
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-950/40'
                    : 'text-slate-300 hover:bg-slate-800/75 hover:text-white'
                }`
              }
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom student card & logout */}
      <div className="border-t border-slate-800/80 p-3.5">
        <div className="mb-2.5 flex items-center gap-3 rounded-xl bg-slate-800/60 px-3 py-2.5">
          <Avatar
            initials={user?.avatarInitials || 'ST'}
            name={user?.name || 'Student'}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {user?.name || 'Student'}
            </p>
            <p className="truncate text-[11px] text-slate-400">
              {user?.major || 'Student Workspace'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-rose-500/15 hover:text-rose-300 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}

export function DarkSidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Desktop fixed dark navy sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            <SidebarContent onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  )
}
