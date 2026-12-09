import { getRelativeDateISO, getTodayISO } from './dateUtils'
import { formatMinutesToDuration, minutesToDecimalHours } from './formatTime'

/**
 * Calculates consecutive days with at least one logged study session (> 0 min),
 * ending today or yesterday so an active streak is preserved before today's session.
 */
export function calculateStudyStreak(sessions = []) {
  const activeDates = new Set(
    sessions
      .filter((session) => Number(session.durationMinutes) > 0 && session.date)
      .map((session) => session.date),
  )

  if (activeDates.size === 0) {
    return { currentStreakDays: 0, studiedToday: false }
  }

  const todayISO = getRelativeDateISO(0)
  const yesterdayISO = getRelativeDateISO(-1)
  const studiedToday = activeDates.has(todayISO)

  let startOffset = null
  if (studiedToday) {
    startOffset = 0
  } else if (activeDates.has(yesterdayISO)) {
    startOffset = -1
  }

  if (startOffset === null) {
    return { currentStreakDays: 0, studiedToday: false }
  }

  let streak = 0
  let offset = startOffset
  while (activeDates.has(getRelativeDateISO(offset))) {
    streak += 1
    offset -= 1
  }

  return { currentStreakDays: streak, studiedToday }
}

/**
 * Builds the last 7 days of study activity from actual logged sessions.
 */
export function buildWeeklyStudyActivity(sessions = []) {
  const dailyMap = new Map()

  sessions.forEach((session) => {
    if (!session.date) return
    const current = dailyMap.get(session.date) || { minutes: 0, count: 0 }
    dailyMap.set(session.date, {
      minutes: current.minutes + (Number(session.durationMinutes) || 0),
      count: current.count + 1,
    })
  })

  const days = []
  for (let offset = -6; offset <= 0; offset += 1) {
    const dateISO = getRelativeDateISO(offset)
    const [year, month, day] = dateISO.split('-').map(Number)
    const localDate = new Date(year, month - 1, day)
    const entry = dailyMap.get(dateISO) || { minutes: 0, count: 0 }

    days.push({
      date: dateISO,
      dayLabel: localDate.toLocaleDateString('en-US', { weekday: 'short' }),
      fullDateLabel: localDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      minutes: entry.minutes,
      hours: minutesToDecimalHours(entry.minutes),
      sessionsCount: entry.count,
    })
  }

  return days
}

/**
 * Aggregates logged study time by subject.
 */
export function buildSubjectDistribution(sessions = [], subjects = []) {
  const subjectLookup = new Map(subjects.map((subject) => [subject.id, subject]))
  const minutesMap = new Map()

  sessions.forEach((session) => {
    const mins = Number(session.durationMinutes) || 0
    if (mins <= 0) return

    const matchedSubject = session.subjectId
      ? subjectLookup.get(session.subjectId)
      : null
    const key = matchedSubject ? matchedSubject.id : 'general'
    minutesMap.set(key, (minutesMap.get(key) || 0) + mins)
  })

  const totalMinutes = Array.from(minutesMap.values()).reduce(
    (sum, mins) => sum + mins,
    0,
  )

  return Array.from(minutesMap.entries())
    .map(([key, minutes]) => {
      const subject = subjectLookup.get(key)
      return {
        id: key,
        code: subject?.code || 'GEN',
        name: subject?.name || 'General Study',
        color: subject?.color || 'slate',
        hexColor: subject?.hexColor || '#64748B',
        minutes,
        hours: minutesToDecimalHours(minutes),
        percentage:
          totalMinutes > 0 ? Math.round((minutes / totalMinutes) * 100) : 0,
      }
    })
    .sort((a, b) => b.minutes - a.minutes)
}

/**
 * Summarizes task completion status from actual task records.
 */
export function buildTaskBreakdown(tasks = []) {
  const today = getTodayISO()
  const completed = tasks.filter((task) => task.status === 'completed').length
  const inProgress = tasks.filter((task) => task.status === 'in-progress').length
  const pending = tasks.filter((task) => task.status === 'pending').length
  const overdue = tasks.filter(
    (task) => task.status !== 'completed' && task.dueDate && task.dueDate < today,
  ).length

  const total = tasks.length
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  return {
    total,
    completed,
    inProgress,
    pending,
    overdue,
    completionRate,
  }
}

/**
 * Generates factual performance insights directly from current student data.
 */
export function buildPerformanceInsights({
  sessions = [],
  weeklyActivity = [],
  subjectDistribution = [],
  taskBreakdown,
  streakInfo,
  weeklyGoalHours = 0,
}) {
  const insights = []

  const weeklyMinutes = weeklyActivity.reduce((sum, day) => sum + day.minutes, 0)
  const weeklyHours = minutesToDecimalHours(weeklyMinutes)

  if (sessions.length === 0) {
    insights.push({
      id: 'no-sessions',
      tone: 'indigo',
      title: 'Start tracking study sessions',
      description:
        'Log your first Pomodoro or stopwatch session to unlock weekly trends and subject time breakdowns.',
    })
  } else {
    if (subjectDistribution.length > 0) {
      const top = subjectDistribution[0]
      insights.push({
        id: 'top-subject',
        tone: 'indigo',
        title: `Most focused subject: ${top.name}`,
        description: `You logged ${formatMinutesToDuration(top.minutes)} (${top.percentage}% of total study time) on ${top.code}.`,
      })
    }

    const bestDay = [...weeklyActivity].sort((a, b) => b.minutes - a.minutes)[0]
    if (bestDay && bestDay.minutes > 0) {
      insights.push({
        id: 'best-day',
        tone: 'emerald',
        title: `Peak day this week: ${bestDay.dayLabel} (${bestDay.fullDateLabel})`,
        description: `You completed ${formatMinutesToDuration(bestDay.minutes)} across ${bestDay.sessionsCount} ${
          bestDay.sessionsCount === 1 ? 'session' : 'sessions'
        }.`,
      })
    }

    if (weeklyGoalHours > 0) {
      const goalPercent = Math.min(
        100,
        Math.round((weeklyHours / weeklyGoalHours) * 100),
      )
      insights.push({
        id: 'weekly-goal',
        tone: goalPercent >= 80 ? 'emerald' : 'amber',
        title: `Weekly goal progress: ${weeklyHours}h of ${weeklyGoalHours}h (${goalPercent}%)`,
        description:
          goalPercent >= 100
            ? 'Great consistency—you have already reached your weekly study target.'
            : `${formatMinutesToDuration(
                Math.max(0, Math.round((weeklyGoalHours - weeklyHours) * 60)),
              )} remaining to meet your weekly goal.`,
      })
    }
  }

  if (taskBreakdown.total > 0) {
    if (taskBreakdown.overdue > 0) {
      insights.push({
        id: 'overdue-tasks',
        tone: 'rose',
        title: `${taskBreakdown.overdue} overdue ${
          taskBreakdown.overdue === 1 ? 'task needs' : 'tasks need'
        } attention`,
        description:
          'Review pending due dates on the Tasks page to stay on schedule.',
      })
    } else {
      insights.push({
        id: 'task-rate',
        tone: 'violet',
        title: `Task completion rate: ${taskBreakdown.completionRate}%`,
        description: `${taskBreakdown.completed} of ${taskBreakdown.total} study tasks completed with zero overdue items.`,
      })
    }
  }

  if (streakInfo.currentStreakDays > 0 && !streakInfo.studiedToday) {
    insights.push({
      id: 'keep-streak',
      tone: 'amber',
      title: `Keep your ${streakInfo.currentStreakDays}-day streak alive`,
      description:
        'Log a quick study session today to extend your active study streak.',
    })
  }

  return insights.slice(0, 4)
}
