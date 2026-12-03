import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bell, CalendarClock, CheckCircle2, Menu } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useStudyData } from '../../hooks/useStudyData'
import { getFriendlyDateLabel, getTodayISO } from '../../utils/dateUtils'
import { Avatar } from '../common/Avatar'

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/subjects': 'Subjects',
  '/tasks': 'Study Tasks',
  '/sessions': 'Study Sessions',
  '/analytics': 'Analytics',
  '/calendar': 'Calendar',
  '/profile': 'Profile & Settings',
}

export function Topbar({ onOpenMobileMenu }) {
  const location = useLocation()
  const { user } = useAuth()
  const { tasks, events } = useStudyData()
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const pageTitle = PAGE_TITLES[location.pathname] || 'Study Space'

  const notifications = useMemo(() => {
    const today = getTodayISO()
    const dueTasks = tasks
      .filter((task) => task.status !== 'completed' && task.dueDate <= today)
      .slice(0, 3)
      .map((task) => ({
        id: `nt-${task.id}`,
        title: task.title,
        meta: `Task due ${getFriendlyDateLabel(task.dueDate)}`,
      }))

    const upcomingEvents = events
      .filter((event) => event.date >= today)
      .slice(0, 2)
      .map((event) => ({
        id: `ne-${event.id}`,
        title: event.title,
        meta: `${getFriendlyDateLabel(event.date)} · ${event.startTime}`,
      }))

    return [...dueTasks, ...upcomingEvents]
  }, [tasks, events])

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: mobile menu toggle + page title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Right: notifications + student profile */}
        <div className="flex items-center gap-3">
          {/* Notifications popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotificationsOpen((prev) => !prev)}
              aria-label="Toggle notifications"
              aria-expanded={notificationsOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-indigo-600 cursor-pointer"
            >
              <Bell className="h-4.5 w-4.5" />
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            {notificationsOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setNotificationsOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 z-20 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:w-80">
                  <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-1 pb-2">
                    <span className="text-xs font-bold text-slate-900">
                      Study Reminders
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600">
                      {notifications.length} items
                    </span>
                  </div>

                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center py-6 text-center text-xs text-slate-500">
                      <CheckCircle2 className="mb-1.5 h-6 w-6 text-emerald-500" />
                      You&apos;re all caught up!
                    </div>
                  ) : (
                    <ul className="space-y-1.5">
                      {notifications.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors hover:bg-slate-50"
                        >
                          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-800">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {item.meta}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Student profile chip */}
          <Link
            to="/profile"
            className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 py-1.5 pr-3 pl-1.5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/40"
          >
            <Avatar
              initials={user?.avatarInitials || 'ST'}
              name={user?.name || 'Student'}
              size="sm"
            />
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold text-slate-900">
                {user?.name || 'Student'}
              </p>
              <p className="text-[11px] text-slate-500">
                {user?.academicLevel || 'Student'}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}
