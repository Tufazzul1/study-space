import { useEffect, useState } from 'react'
import { CheckCircle2, Pause, Play, RotateCcw, Save, Timer } from 'lucide-react'
import { useStudyData } from '../../hooks/useStudyData'
import { getTodayISO } from '../../utils/dateUtils'
import { formatTimerSeconds } from '../../utils/formatTime'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

const PRESET_MINUTES = [15, 25, 45]

export function QuickTimerCard() {
  const { subjects, addSession } = useStudyData()

  const [selectedMinutes, setSelectedMinutes] = useState(25)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [subjectId, setSubjectId] = useState('')
  const [savedFeedback, setSavedFeedback] = useState('')

  const activeSubjectId =
    subjectId && subjects.some((sub) => sub.id === subjectId)
      ? subjectId
      : subjects[0]?.id || ''

  useEffect(() => {
    if (!isRunning) return undefined

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [isRunning])

  const handleSelectPreset = (minutes) => {
    setIsRunning(false)
    setSelectedMinutes(minutes)
    setSecondsLeft(minutes * 60)
    setSavedFeedback('')
  }

  const handleReset = () => {
    setIsRunning(false)
    setSecondsLeft(selectedMinutes * 60)
    setSavedFeedback('')
  }

  const elapsedSeconds = selectedMinutes * 60 - secondsLeft
  const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60))

  const handleLogQuickSession = () => {
    const minutesToSave =
      elapsedSeconds >= 30 ? elapsedMinutes : selectedMinutes

    addSession({
      subjectId: activeSubjectId || null,
      mode: 'pomodoro',
      durationMinutes: minutesToSave,
      date: getTodayISO(),
      startTime: new Date().toTimeString().slice(0, 5),
      focusRating: 5,
      notes: 'Logged from Quick Study Timer on Dashboard.',
    })

    setIsRunning(false)
    setSecondsLeft(selectedMinutes * 60)
    setSavedFeedback(`Saved ${minutesToSave}m study session!`)
    window.setTimeout(() => setSavedFeedback(''), 3000)
  }

  return (
    <Card className="flex flex-col justify-between bg-gradient-to-br from-white via-white to-indigo-50/40">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Timer className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Quick Study Timer
              </h2>
              <p className="text-xs text-slate-500">Pomodoro focus countdown</p>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {PRESET_MINUTES.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => handleSelectPreset(mins)}
                className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedMinutes === mins
                    ? 'bg-white text-indigo-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>

        {/* Countdown display */}
        <div className="my-6 rounded-2xl border border-indigo-100 bg-white px-4 py-6 text-center shadow-2xs">
          <p className="text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
            {formatTimerSeconds(secondsLeft)}
          </p>
          <p className="mt-1.5 text-xs font-medium text-slate-500">
            {isRunning
              ? 'Focus session in progress...'
              : secondsLeft === 0
                ? 'Session complete! Save your progress below.'
                : 'Ready to focus'}
          </p>
        </div>

        {/* Subject selector */}
        <div className="mb-4">
          <label
            htmlFor="quick-timer-subject"
            className="mb-1 block text-xs font-semibold text-slate-600"
          >
            Focus Subject
          </label>
          <select
            id="quick-timer-subject"
            value={activeSubjectId}
            onChange={(event) => setSubjectId(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            {subjects.length === 0 ? (
              <option value="">General Study (no subjects yet)</option>
            ) : (
              subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.code} — {subject.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => setIsRunning((prev) => !prev)}
            className="flex-1"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start Focus
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleReset}
            aria-label="Reset timer"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleLogQuickSession}
            title="Log this study session"
          >
            <Save className="h-4 w-4" />
            Log
          </Button>
        </div>

        {savedFeedback && (
          <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {savedFeedback}
          </p>
        )}
      </div>
    </Card>
  )
}
