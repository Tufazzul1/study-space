import { useContext, useMemo, useState } from 'react'
import { BookOpen, Clock, Flame, History } from 'lucide-react'
import { StudyDataContext } from '../../context/contexts'
import { getTodayISO } from '../../utils/dateUtils'
import { formatMinutesToDuration } from '../../utils/formatTime'
import { StatCard } from '../dashboard/StatCard'
import { SessionHistoryList } from './SessionHistoryList'
import { SessionTimerCard } from './SessionTimerCard'
import { INITIAL_STUDY_SESSIONS, SESSION_SUBJECTS } from './sessionsData'

export function StudySessionsSection({
  subjects: subjectsProp,
  sessions: sessionsProp,
  onAddSession,
  className = '',
}) {
  const studyContext = useContext(StudyDataContext)
  const [localSessions, setLocalSessions] = useState(INITIAL_STUDY_SESSIONS)

  const hasContextSubjects = Boolean(studyContext?.subjects?.length)
  const hasContextSessions = Boolean(studyContext?.sessions?.length)

  const subjects =
    subjectsProp ??
    (hasContextSubjects ? studyContext.subjects : SESSION_SUBJECTS)

  const sessions =
    sessionsProp ??
    (hasContextSessions ? studyContext.sessions : localSessions)

  const todayISO = getTodayISO()

  const summary = useMemo(() => {
    const totalMinutes = sessions.reduce(
      (sum, session) => sum + (Number(session.durationMinutes) || 0),
      0,
    )
    const todayMinutes = sessions
      .filter((session) => session.date === todayISO)
      .reduce((sum, session) => sum + (Number(session.durationMinutes) || 0), 0)

    const avgMinutes =
      sessions.length > 0 ? Math.round(totalMinutes / sessions.length) : 0

    const minutesBySubject = new Map()
    sessions.forEach((session) => {
      if (!session.subjectId) return
      const prev = minutesBySubject.get(session.subjectId) || 0
      minutesBySubject.set(
        session.subjectId,
        prev + (Number(session.durationMinutes) || 0),
      )
    })

    let topSubjectCode = 'General'
    let topSubjectMinutes = 0
    minutesBySubject.forEach((mins, subjectId) => {
      if (mins > topSubjectMinutes) {
        topSubjectMinutes = mins
        const found = subjects.find((subject) => subject.id === subjectId)
        if (found) topSubjectCode = found.code
      }
    })

    return {
      totalMinutes,
      todayMinutes,
      avgMinutes,
      totalCount: sessions.length,
      topSubjectCode,
      topSubjectMinutes,
    }
  }, [sessions, subjects, todayISO])

  const handleSaveSession = (sessionPayload) => {
    const newSession = {
      id: `ses-${Date.now()}`,
      subjectId: sessionPayload.subjectId || null,
      taskId: null,
      mode: sessionPayload.mode || 'pomodoro',
      durationMinutes: Math.max(1, Number(sessionPayload.durationMinutes) || 25),
      date: getTodayISO(),
      startTime: new Date().toTimeString().slice(0, 5),
      focusRating: 5,
      notes: sessionPayload.notes || '',
    }

    if (onAddSession) {
      onAddSession(newSession)
      return
    }

    if (hasContextSessions && studyContext?.addSession) {
      studyContext.addSession(newSession)
      return
    }

    setLocalSessions((prev) => [newSession, ...prev])
  }

  return (
    <section
      aria-label="Study Sessions Section"
      className={`space-y-6 ${className}`}
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Study Sessions
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Run focused Pomodoro sprints or track open-ended study time by subject.
          </p>
        </div>
      </div>

      {/* Session Duration Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today's Focus"
          value={formatMinutesToDuration(summary.todayMinutes)}
          helper="Logged today across subjects"
          icon={Flame}
          tone="indigo"
        />
        <StatCard
          label="Total Study Time"
          value={formatMinutesToDuration(summary.totalMinutes)}
          helper="Cumulative recorded duration"
          icon={Clock}
          tone="emerald"
        />
        <StatCard
          label="Sessions Logged"
          value={summary.totalCount}
          helper={`Avg ${formatMinutesToDuration(summary.avgMinutes)} per session`}
          icon={History}
          tone="violet"
        />
        <StatCard
          label="Top Subject"
          value={summary.topSubjectCode}
          helper={
            summary.topSubjectMinutes > 0
              ? `${formatMinutesToDuration(summary.topSubjectMinutes)} focused`
              : 'Select a subject to start'
          }
          icon={BookOpen}
          tone="amber"
        />
      </div>

      {/* Main Responsive Content Grid */}
      <div className="grid items-start gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SessionTimerCard
            subjects={subjects}
            onSaveSession={handleSaveSession}
          />
        </div>

        <div className="xl:col-span-7">
          <SessionHistoryList sessions={sessions} subjects={subjects} />
        </div>
      </div>
    </section>
  )
}
