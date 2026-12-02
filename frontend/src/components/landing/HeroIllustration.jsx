import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  LayoutDashboard,
  Sparkles,
  Timer,
} from 'lucide-react'

const PREVIEW_SUBJECTS = [
  { name: 'Data Structures', progress: 75, color: 'bg-indigo-500' },
  { name: 'Database Systems', progress: 68, color: 'bg-violet-500' },
  { name: 'Linear Algebra', progress: 55, color: 'bg-emerald-500' },
]

const PREVIEW_TASKS = [
  { title: 'Solve 5 Dijkstra graph problems', tag: 'CS-301', done: true },
  { title: 'Normalize ER diagram to 3NF', tag: 'CS-315', done: false },
  { title: 'Review eigenvalues chapter', tag: 'MATH-204', done: false },
]

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl pt-4 pb-8 sm:px-4">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-200/50 via-violet-200/40 to-sky-100/50 blur-2xl"
        aria-hidden="true"
      />

      {/* Main workspace preview frame */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-indigo-950/10">
        {/* Window top bar */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 shadow-2xs">
            studyspace.app/dashboard
          </span>
          <span className="text-[11px] font-semibold text-indigo-600">Fall 2026</span>
        </div>

        {/* Mini dashboard body */}
        <div className="grid grid-cols-12">
          {/* Dark navy mini sidebar */}
          <div className="col-span-3 hidden flex-col justify-between bg-slate-900 p-3 text-slate-300 sm:flex">
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-lg bg-indigo-600/90 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                <LayoutDashboard className="h-3.5 w-3.5" />
                Dashboard
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400">
                <BookOpen className="h-3.5 w-3.5" />
                Subjects
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400">
                <Timer className="h-3.5 w-3.5" />
                Sessions
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400">
                <BarChart3 className="h-3.5 w-3.5" />
                Analytics
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400">
                <CalendarDays className="h-3.5 w-3.5" />
                Calendar
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-slate-800/80 p-2">
              <p className="text-[10px] font-medium text-slate-400">Weekly Goal</p>
              <p className="mt-0.5 text-xs font-bold text-white">18.5 / 24h</p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
                <div className="h-full w-3/4 rounded-full bg-indigo-400" />
              </div>
            </div>
          </div>

          {/* Main preview cards */}
          <div className="col-span-12 space-y-3.5 bg-slate-50/60 p-4 sm:col-span-9">
            {/* AI suggestion strip */}
            <div className="flex items-start gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/80 p-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-indigo-950">
                  Smart Study Recommendation
                </p>
                <p className="mt-0.5 text-[11px] text-indigo-700">
                  Focus 45m on CS-315 ER Normalization before tonight&apos;s deadline.
                </p>
              </div>
            </div>

            {/* Subject progress preview */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Subject Progress
                </span>
                <span className="text-[11px] font-medium text-indigo-600">5 Active</span>
              </div>
              <div className="space-y-2.5">
                {PREVIEW_SUBJECTS.map((subject) => (
                  <div key={subject.name}>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="font-medium text-slate-700">{subject.name}</span>
                      <span className="font-semibold text-slate-500">{subject.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${subject.color}`}
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority tasks preview */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <span className="mb-2 block text-xs font-semibold text-slate-800">
                Today&apos;s Priority Tasks
              </span>
              <div className="space-y-2">
                {PREVIEW_TASKS.map((task) => (
                  <div
                    key={task.title}
                    className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2 truncate">
                      {task.done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                      )}
                      <span
                        className={`truncate text-[11px] font-medium ${
                          task.done ? 'text-slate-400 line-through' : 'text-slate-700'
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>
                    <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                      {task.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Focus Timer chip */}
      <div className="animate-float-slow absolute -bottom-2 left-2 flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg sm:-left-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Clock className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-[10px] font-medium text-slate-500">Pomodoro Focus</p>
          <p className="text-sm font-bold text-slate-900 tabular-nums">25:00</p>
        </div>
      </div>

      {/* Floating Study Streak chip */}
      <div className="animate-float-delayed absolute -top-2 right-2 flex items-center gap-2 rounded-xl border border-amber-200/80 bg-white px-3.5 py-2 shadow-lg sm:-right-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
          <Flame className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-[10px] font-medium text-slate-500">Study Streak</p>
          <p className="text-xs font-bold text-slate-900">6 Days Running</p>
        </div>
      </div>
    </div>
  )
}
