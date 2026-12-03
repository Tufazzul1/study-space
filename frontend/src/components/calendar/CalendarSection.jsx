import { useContext, useMemo, useState } from 'react'
import { StudyDataContext } from '../../context/contexts'
import { getTodayISO } from '../../utils/dateUtils'
import { CalendarGrid } from './CalendarGrid'
import { SelectedDatePanel } from './SelectedDatePanel'
import {
  CALENDAR_SUBJECTS,
  EVENT_TYPE_CONFIG,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_CALENDAR_TASKS,
} from './calendarData'

const CATEGORY_ORDER = { exam: 0, deadline: 1, study: 2, task: 3 }

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Items' },
  { id: 'task', label: 'Study Tasks' },
  { id: 'exam', label: 'Exams' },
  { id: 'deadline', label: 'Deadlines' },
  { id: 'study', label: 'Study Blocks' },
]

function normalizeEventCategory(rawType) {
  if (rawType === 'exam') return 'exam'
  if (rawType === 'deadline') return 'deadline'
  return 'study'
}

export function CalendarSection({
  subjects: subjectsProp,
  events: eventsProp,
  tasks: tasksProp,
  onToggleTask,
  className = '',
}) {
  const studyContext = useContext(StudyDataContext)
  const [localTasks, setLocalTasks] = useState(INITIAL_CALENDAR_TASKS)

  const todayISO = getTodayISO()
  const [todayYear, todayMonth] = todayISO.split('-').map(Number)

  const [viewYear, setViewYear] = useState(todayYear)
  const [viewMonth, setViewMonth] = useState(todayMonth - 1)
  const [selectedDate, setSelectedDate] = useState(todayISO)
  const [categoryFilter, setCategoryFilter] = useState('all')

  const hasContextSubjects = Boolean(studyContext?.subjects?.length)
  const hasContextEvents = Boolean(studyContext?.events?.length)
  const hasContextTasks = Boolean(studyContext?.tasks?.length)

  const subjects =
    subjectsProp ??
    (hasContextSubjects ? studyContext.subjects : CALENDAR_SUBJECTS)

  const events =
    eventsProp ??
    (hasContextEvents ? studyContext.events : INITIAL_CALENDAR_EVENTS)

  const tasks =
    tasksProp ?? (hasContextTasks ? studyContext.tasks : localTasks)

  const allNormalizedItems = useMemo(() => {
    const normalizedEvents = events.map((event) => {
      const category = event.category || normalizeEventCategory(event.type)
      const timeLabel =
        event.startTime && event.endTime && event.endTime !== event.startTime
          ? `${event.startTime} – ${event.endTime}`
          : event.startTime || ''

      return {
        id: `evt-${event.id}`,
        rawId: event.id,
        title: event.title,
        category,
        subjectId: event.subjectId || null,
        date: event.date,
        timeLabel,
        location: event.location || '',
        description: event.notes || '',
      }
    })

    const normalizedTasks = tasks
      .filter((task) => Boolean(task.dueDate))
      .map((task) => ({
        id: `tsk-${task.id}`,
        rawId: task.id,
        title: task.title,
        category: 'task',
        subjectId: task.subjectId || null,
        date: task.dueDate,
        priority: task.priority,
        status: task.status,
        estimatedMinutes: task.estimatedMinutes,
        description: task.description || '',
      }))

    return [...normalizedEvents, ...normalizedTasks].sort((a, b) => {
      const catDiff =
        (CATEGORY_ORDER[a.category] ?? 9) - (CATEGORY_ORDER[b.category] ?? 9)
      if (catDiff !== 0) return catDiff
      return (a.timeLabel || '').localeCompare(b.timeLabel || '')
    })
  }, [events, tasks])

  const filteredItems = useMemo(() => {
    if (categoryFilter === 'all') return allNormalizedItems
    return allNormalizedItems.filter((item) => item.category === categoryFilter)
  }, [allNormalizedItems, categoryFilter])

  const itemsByDate = useMemo(() => {
    const map = new Map()
    filteredItems.forEach((item) => {
      if (!item.date) return
      const existing = map.get(item.date) || []
      existing.push(item)
      map.set(item.date, existing)
    })
    return map
  }, [filteredItems])

  const currentMonthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`

  const monthCounts = useMemo(() => {
    const counts = { all: 0, task: 0, exam: 0, deadline: 0, study: 0 }
    allNormalizedItems.forEach((item) => {
      if (!item.date?.startsWith(currentMonthPrefix)) return
      counts.all += 1
      if (counts[item.category] !== undefined) {
        counts[item.category] += 1
      }
    })
    return counts
  }, [allNormalizedItems, currentMonthPrefix])

  const selectedDateItems = itemsByDate.get(selectedDate) || []

  const handlePrevMonth = () => {
    setViewMonth((prevMonth) => {
      if (prevMonth === 0) {
        setViewYear((prevYear) => prevYear - 1)
        return 11
      }
      return prevMonth - 1
    })
  }

  const handleNextMonth = () => {
    setViewMonth((prevMonth) => {
      if (prevMonth === 11) {
        setViewYear((prevYear) => prevYear + 1)
        return 0
      }
      return prevMonth + 1
    })
  }

  const handleGoToToday = () => {
    setViewYear(todayYear)
    setViewMonth(todayMonth - 1)
    setSelectedDate(todayISO)
  }

  const handleSelectDate = (isoDate, dateObj) => {
    setSelectedDate(isoDate)
    if (
      dateObj.getMonth() !== viewMonth ||
      dateObj.getFullYear() !== viewYear
    ) {
      setViewYear(dateObj.getFullYear())
      setViewMonth(dateObj.getMonth())
    }
  }

  const handleToggleTask = (taskId) => {
    if (onToggleTask) {
      onToggleTask(taskId)
      return
    }
    if (hasContextTasks && studyContext?.toggleTaskStatus) {
      studyContext.toggleTaskStatus(taskId)
      return
    }
    setLocalTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === 'completed' ? 'pending' : 'completed',
            }
          : task,
      ),
    )
  }

  return (
    <section
      aria-label="Calendar Section"
      className={`space-y-6 ${className}`}
    >
      {/* Header & Category Filter Legend */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Study Calendar
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Stay ahead of upcoming study tasks, exams, and assignment deadlines.
          </p>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((option) => {
            const isActive = categoryFilter === option.id
            const typeCfg =
              option.id !== 'all' ? EVENT_TYPE_CONFIG[option.id] : null
            const count = monthCounts[option.id] ?? 0

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setCategoryFilter(option.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'border-indigo-200 bg-indigo-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {typeCfg && (
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-white' : typeCfg.dot
                    }`}
                  />
                )}
                <span>{option.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Responsive Calendar + Selected Date Panel Grid */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CalendarGrid
            viewYear={viewYear}
            viewMonth={viewMonth}
            todayISO={todayISO}
            selectedDate={selectedDate}
            itemsByDate={itemsByDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onGoToToday={handleGoToToday}
            onSelectDate={handleSelectDate}
          />
        </div>

        <div className="lg:col-span-4">
          <SelectedDatePanel
            selectedDate={selectedDate}
            todayISO={todayISO}
            items={selectedDateItems}
            subjects={subjects}
            onToggleTask={handleToggleTask}
          />
        </div>
      </div>
    </section>
  )
}
