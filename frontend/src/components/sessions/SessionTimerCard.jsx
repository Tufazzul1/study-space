import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  Timer,
} from 'lucide-react'
import { formatMinutesToDuration, formatTimerSeconds } from '../../utils/formatTime'
import { getSubjectColorTheme } from '../../utils/subjectColors'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { POMODORO_PRESETS } from './sessionsData'

const STATUS_LABELS = {
  idle: 'Ready to focus',
  running: 'Session in progress',
  paused: 'Timer paused',
  completed: 'Sprint complete!',
}

export function SessionTimerCard({ subjects = [], onSaveSession }) {
  const [mode, setMode] = useState('pomodoro')
  const [selectedPresetId, setSelectedPresetId] = useState(POMODORO_PRESETS[0].id)
  const [status, setStatus] = useState('idle')
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [selectedSubjectId, setSelectedSubjectId] = useState('')
  const [sessionNotes, setSessionNotes] = useState('')
  const [feedback, setFeedback] = useState('')

  const activePreset =
    POMODORO_PRESETS.find((preset) => preset.id === selectedPresetId) ||
    POMODORO_PRESETS[0]

  const targetSeconds = activePreset.minutes * 60
  const isPomodoroCompleted =
    mode === 'pomodoro' && elapsedSeconds >= targetSeconds
  const effectiveStatus = isPomodoroCompleted ? 'completed' : status

  const activeSubjectId =
    selectedSubjectId && subjects.some((sub) => sub.id === selectedSubjectId)
      ? selectedSubjectId
      : subjects[0]?.id || ''

  const activeSubject =
    subjects.find((sub) => sub.id === activeSubjectId) || null
  const subjectTheme = getSubjectColorTheme(activeSubject?.color)

  useEffect(() => {
    if (effectiveStatus !== 'running') return undefined

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1
        if (mode === 'pomodoro' && next >= targetSeconds) {
          return targetSeconds
        }
        return next
      })
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [effectiveStatus, mode, targetSeconds])

  const displaySeconds =
    mode === 'pomodoro'
      ? Math.max(0, targetSeconds - elapsedSeconds)
      : elapsedSeconds

  const progressPercentage =
    mode === 'pomodoro' && targetSeconds > 0
      ? Math.min(100, Math.round((elapsedSeconds / targetSeconds) * 100))
      : Math.min(100, Math.round(((elapsedSeconds % 3600) / 3600) * 100))

  const elapsedMinutesExact = elapsedSeconds / 60
  const loggedDurationPreview =
    elapsedSeconds >= 30
      ? Math.max(1, Math.round(elapsedMinutesExact))
      : mode === 'pomodoro'
        ? activePreset.minutes
        : 1

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return
    setMode(nextMode)
    setStatus('idle')
    setElapsedSeconds(0)
    setFeedback('')
  }

  const handlePresetSelect = (presetId) => {
    setSelectedPresetId(presetId)
    setStatus('idle')
    setElapsedSeconds(0)
    setFeedback('')
  }

  const handleStart = () => {
    setFeedback('')
    if (effectiveStatus === 'completed') {
      setElapsedSeconds(0)
    }
    setStatus('running')
  }

  const handlePause = () => {
    setStatus('paused')
  }

  const handleResume = () => {
    setFeedback('')
    setStatus('running')
  }

  const handleReset = () => {
    setStatus('idle')
    setElapsedSeconds(0)
    setFeedback('')
  }

  const handleLogSession = () => {
    const minutesToSave =
      elapsedSeconds >= 30
        ? Math.max(1, Math.round(elapsedSeconds / 60))
        : mode === 'pomodoro'
          ? activePreset.minutes
          : 15

    const defaultNote =
      mode === 'pomodoro'
        ? `${activePreset.label} completed via Study Timer.`
        : 'Tracked via Stopwatch study timer.'

    onSaveSession?.({
      subjectId: activeSubjectId || null,
      mode,
      durationMinutes: minutesToSave,
      notes: sessionNotes.trim() || defaultNote,
    })

    setStatus('idle')
    setElapsedSeconds(0)
    setSessionNotes('')
    setFeedback(`Saved ${formatMinutesToDuration(minutesToSave)} to your study history!`)
    window.setTimeout(() => setFeedback(''), 3500)
  }

  const statusText =
    effectiveStatus === 'running' &&
    mode === 'pomodoro' &&
    activePreset.kind === 'break'
      ? 'Break in progress'
      : STATUS_LABELS[effectiveStatus]

  return (
    <Card className="bg-gradient-to-br from-white via-white to-indigo-50/40">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            {mode === 'pomodoro' ? (
              <Timer className="h-5 w-5" />
            ) : (
              <Clock className="h-5 w-5" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              {mode === 'pomodoro' ? 'Pomodoro Focus Timer' : 'Study Stopwatch'}
            </h3>
            <p className="text-xs text-slate-500">
              {mode === 'pomodoro'
                ? activePreset.description
                : 'Track open-ended deep work and save exact elapsed duration'}
            </p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div
          role="tablist"
          aria-label="Timer Mode"
          className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pomodoro'}
            onClick={() => handleModeChange('pomodoro')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'pomodoro'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Timer className="h-3.5 w-3.5" />
            Pomodoro
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'stopwatch'}
            onClick={() => handleModeChange('stopwatch')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'stopwatch'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            Stopwatch
          </button>
        </div>
      </div>

      {/* Pomodoro Preset Pills */}
      {mode === 'pomodoro' && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {POMODORO_PRESETS.map((preset) => {
            const isSelected = preset.id === activePreset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetSelect(preset.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-200 bg-indigo-50 text-indigo-700 shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      )}

      {/* Main Timer Display */}
      <div className="mt-5 rounded-2xl border border-indigo-100 bg-white px-5 py-7 text-center shadow-2xs sm:py-8">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <Badge
            tone={
              effectiveStatus === 'running'
                ? 'indigo'
                : effectiveStatus === 'completed'
                  ? 'emerald'
                  : effectiveStatus === 'paused'
                    ? 'amber'
                    : 'slate'
            }
          >
            {statusText}
          </Badge>

          {activeSubject && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${subjectTheme.softBg} ${subjectTheme.softText} ${subjectTheme.border}`}
            >
              <span className={`h-2 w-2 rounded-full ${subjectTheme.dot}`} />
              {activeSubject.code}
            </span>
          )}
        </div>

        <p
          data-testid="timer-display"
          className="text-5xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-6xl"
        >
          {formatTimerSeconds(displaySeconds)}
        </p>

        <div className="mx-auto mt-5 max-w-md">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                effectiveStatus === 'completed'
                  ? 'bg-emerald-500'
                  : activePreset.kind === 'break' && mode === 'pomodoro'
                    ? 'bg-sky-500'
                    : 'bg-indigo-600'
              }`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>
              Elapsed:{' '}
              <strong className="font-semibold text-slate-700 tabular-nums">
                {formatTimerSeconds(elapsedSeconds)}
              </strong>
            </span>
            <span>
              {mode === 'pomodoro'
                ? `Target: ${activePreset.minutes}m (${progressPercentage}%)`
                : `Session preview: ${formatMinutesToDuration(loggedDurationPreview)}`}
            </span>
          </div>
        </div>
      </div>

      {/* Subject Selection & Session Note */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="study-session-subject"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-600 uppercase"
          >
            Subject
          </label>
          <select
            id="study-session-subject"
            value={activeSubjectId}
            onChange={(event) => setSelectedSubjectId(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            {subjects.length === 0 ? (
              <option value="">General Study</option>
            ) : (
              subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.code} — {subject.name}
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor="study-session-notes"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-600 uppercase"
          >
            Session Focus Note
          </label>
          <input
            id="study-session-notes"
            type="text"
            value={sessionNotes}
            onChange={(event) => setSessionNotes(event.target.value)}
            placeholder="e.g., Practice chapter 5 problems..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
        </div>
      </div>

      {/* Controls: Start / Pause / Resume / Reset / Save */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        {effectiveStatus === 'idle' && (
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleStart}
            className="flex-1 sm:flex-none sm:min-w-[140px]"
          >
            <Play className="h-4 w-4" />
            Start
          </Button>
        )}

        {effectiveStatus === 'running' && (
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handlePause}
            className="flex-1 sm:flex-none sm:min-w-[140px]"
          >
            <Pause className="h-4 w-4" />
            Pause
          </Button>
        )}

        {effectiveStatus === 'paused' && (
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleResume}
            className="flex-1 sm:flex-none sm:min-w-[140px]"
          >
            <Play className="h-4 w-4" />
            Resume
          </Button>
        )}

        {effectiveStatus === 'completed' && (
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleStart}
            className="flex-1 sm:flex-none sm:min-w-[140px]"
          >
            <Sparkles className="h-4 w-4" />
            Start New Sprint
          </Button>
        )}

        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={handleReset}
          disabled={effectiveStatus === 'idle' && elapsedSeconds === 0}
          className="disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={handleLogSession}
          className="ml-auto"
        >
          <Save className="h-4 w-4" />
          Save Session
        </Button>
      </div>

      {feedback && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
    </Card>
  )
}
