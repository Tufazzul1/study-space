import { BrowserRouter } from 'react-router-dom'
import { BookOpenCheck, CheckCircle2, LogIn, LogOut } from 'lucide-react'
import { AuthProvider } from './context/AuthContext'
import { StudyDataProvider } from './context/StudyDataContext'
import { useAuth } from './hooks/useAuth'
import { useStudyData } from './hooks/useStudyData'
import { formatMinutesToDuration } from './utils/formatTime'

function SetupStatusCard() {
  const { user, isAuthenticated, loginAsDemo, logout } = useAuth()
  const { stats } = useStudyData()

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <BookOpenCheck className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Study Space
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Dummy data, AuthContext, and StudyDataContext are wired with localStorage persistence.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-left text-xs text-slate-600">
          <div>
            <span className="block text-slate-400">Subjects</span>
            <strong className="text-sm text-slate-900">{stats.totalSubjects}</strong>
          </div>
          <div>
            <span className="block text-slate-400">Logged Study</span>
            <strong className="text-sm text-slate-900">
              {formatMinutesToDuration(stats.totalStudyMinutes)}
            </strong>
          </div>
          <div>
            <span className="block text-slate-400">Pending Tasks</span>
            <strong className="text-sm text-slate-900">{stats.pendingTasksCount}</strong>
          </div>
          <div>
            <span className="block text-slate-400">Upcoming Events</span>
            <strong className="text-sm text-slate-900">{stats.upcomingEventsCount}</strong>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center gap-3">
          {isAuthenticated ? (
            <>
              <p className="text-xs text-slate-600">
                Signed in as <strong className="text-slate-900">{user.name}</strong> ({user.major})
              </p>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={loginAsDemo}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <LogIn className="h-3.5 w-3.5" />
              Test Demo Student Login
            </button>
          )}

          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Step 2 Data & Contexts Verified
          </div>
        </div>
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StudyDataProvider>
          <SetupStatusCard />
        </StudyDataProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
