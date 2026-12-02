import { useCallback, useEffect, useMemo, useState } from 'react'
import { StudyDataContext } from './contexts'
import { mockEvents, mockSessions, mockSubjects, mockTasks } from '../data'
import { getTodayISO } from '../utils/dateUtils'
import { loadFromStorage, saveToStorage } from '../utils/storage'

const STORAGE_KEYS = {
  SUBJECTS: 'studyspace_subjects',
  TASKS: 'studyspace_tasks',
  SESSIONS: 'studyspace_sessions',
  EVENTS: 'studyspace_events',
}

const COLOR_HEX_MAP = {
  indigo: '#4F46E5',
  emerald: '#10B981',
  amber: '#F59E0B',
  rose: '#F43F5E',
  sky: '#0EA5E9',
  violet: '#8B5CF6',
}

export function StudyDataProvider({ children }) {
  const [subjects, setSubjects] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SUBJECTS, mockSubjects),
  )
  const [tasks, setTasks] = useState(() =>
    loadFromStorage(STORAGE_KEYS.TASKS, mockTasks),
  )
  const [sessions, setSessions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SESSIONS, mockSessions),
  )
  const [events, setEvents] = useState(() =>
    loadFromStorage(STORAGE_KEYS.EVENTS, mockEvents),
  )

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SUBJECTS, subjects)
  }, [subjects])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TASKS, tasks)
  }, [tasks])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SESSIONS, sessions)
  }, [sessions])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EVENTS, events)
  }, [events])

  // --- Subject CRUD ---
  const addSubject = useCallback((subjectInput) => {
    const color = subjectInput.color || 'indigo'
    const newSubject = {
      id: `sub-${Date.now()}`,
      code: subjectInput.code?.trim() || 'COURSE',
      name: subjectInput.name?.trim() || 'Untitled Subject',
      instructor: subjectInput.instructor?.trim() || 'TBA',
      credits: Number(subjectInput.credits) || 3,
      semester: subjectInput.semester?.trim() || 'Fall 2026',
      color,
      hexColor: subjectInput.hexColor || COLOR_HEX_MAP[color] || '#4F46E5',
      weeklyGoalHours: Number(subjectInput.weeklyGoalHours) || 4,
      targetTopics: Number(subjectInput.targetTopics) || 8,
      completedTopics: Number(subjectInput.completedTopics) || 0,
      description: subjectInput.description?.trim() || '',
    }

    setSubjects((prev) => [newSubject, ...prev])
    return newSubject
  }, [])

  const updateSubject = useCallback((subjectId, updates) => {
    setSubjects((prev) =>
      prev.map((subject) => {
        if (subject.id !== subjectId) return subject
        const nextColor = updates.color || subject.color
        return {
          ...subject,
          ...updates,
          color: nextColor,
          hexColor: updates.hexColor || COLOR_HEX_MAP[nextColor] || subject.hexColor,
        }
      }),
    )
  }, [])

  const deleteSubject = useCallback((subjectId) => {
    setSubjects((prev) => prev.filter((subject) => subject.id !== subjectId))
    setTasks((prev) => prev.filter((task) => task.subjectId !== subjectId))
    setEvents((prev) => prev.filter((event) => event.subjectId !== subjectId))
    setSessions((prev) =>
      prev.map((session) =>
        session.subjectId === subjectId ? { ...session, subjectId: null } : session,
      ),
    )
  }, [])

  // --- Task CRUD ---
  const addTask = useCallback((taskInput) => {
    const status = taskInput.status || 'pending'
    const newTask = {
      id: `task-${Date.now()}`,
      subjectId: taskInput.subjectId || null,
      title: taskInput.title?.trim() || 'Untitled Task',
      description: taskInput.description?.trim() || '',
      priority: taskInput.priority || 'medium',
      status,
      dueDate: taskInput.dueDate || getTodayISO(),
      estimatedMinutes: Number(taskInput.estimatedMinutes) || 45,
      completedAt: status === 'completed' ? getTodayISO() : null,
    }

    setTasks((prev) => [newTask, ...prev])
    return newTask
  }, [])

  const updateTask = useCallback((taskId, updates) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        const nextStatus = updates.status || task.status
        return {
          ...task,
          ...updates,
          completedAt:
            nextStatus === 'completed'
              ? task.completedAt || getTodayISO()
              : null,
        }
      }),
    )
  }, [])

  const toggleTaskStatus = useCallback((taskId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        const isCompleted = task.status === 'completed'
        return {
          ...task,
          status: isCompleted ? 'pending' : 'completed',
          completedAt: isCompleted ? null : getTodayISO(),
        }
      }),
    )
  }, [])

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }, [])

  // --- Study Session CRUD ---
  const addSession = useCallback((sessionInput) => {
    const newSession = {
      id: `ses-${Date.now()}`,
      subjectId: sessionInput.subjectId || null,
      taskId: sessionInput.taskId || null,
      mode: sessionInput.mode || 'manual',
      durationMinutes: Math.max(1, Number(sessionInput.durationMinutes) || 25),
      date: sessionInput.date || getTodayISO(),
      startTime: sessionInput.startTime || '12:00',
      focusRating: Number(sessionInput.focusRating) || 4,
      notes: sessionInput.notes?.trim() || '',
    }

    setSessions((prev) => [newSession, ...prev])
    return newSession
  }, [])

  const updateSession = useCallback((sessionId, updates) => {
    setSessions((prev) =>
      prev.map((session) =>
        session.id === sessionId ? { ...session, ...updates } : session,
      ),
    )
  }, [])

  const deleteSession = useCallback((sessionId) => {
    setSessions((prev) => prev.filter((session) => session.id !== sessionId))
  }, [])

  // --- Calendar Event CRUD ---
  const addEvent = useCallback((eventInput) => {
    const newEvent = {
      id: `evt-${Date.now()}`,
      title: eventInput.title?.trim() || 'Study Block',
      type: eventInput.type || 'study',
      subjectId: eventInput.subjectId || null,
      date: eventInput.date || getTodayISO(),
      startTime: eventInput.startTime || '09:00',
      endTime: eventInput.endTime || '10:00',
      location: eventInput.location?.trim() || '',
      notes: eventInput.notes?.trim() || '',
    }

    setEvents((prev) => [newEvent, ...prev])
    return newEvent
  }, [])

  const updateEvent = useCallback((eventId, updates) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId ? { ...event, ...updates } : event,
      ),
    )
  }, [])

  const deleteEvent = useCallback((eventId) => {
    setEvents((prev) => prev.filter((event) => event.id !== eventId))
  }, [])

  // --- Reset helper for frontend testing ---
  const resetDemoData = useCallback(() => {
    setSubjects(mockSubjects)
    setTasks(mockTasks)
    setSessions(mockSessions)
    setEvents(mockEvents)
  }, [])

  // --- Lookup & summary helpers ---
  const getSubjectById = useCallback(
    (subjectId) => subjects.find((subject) => subject.id === subjectId) || null,
    [subjects],
  )

  const stats = useMemo(() => {
    const today = getTodayISO()
    const totalStudyMinutes = sessions.reduce(
      (sum, session) => sum + (Number(session.durationMinutes) || 0),
      0,
    )
    const todayStudyMinutes = sessions
      .filter((session) => session.date === today)
      .reduce((sum, session) => sum + (Number(session.durationMinutes) || 0), 0)
    const completedTasksCount = tasks.filter(
      (task) => task.status === 'completed',
    ).length
    const pendingTasksCount = tasks.filter(
      (task) => task.status !== 'completed',
    ).length
    const upcomingEventsCount = events.filter(
      (event) => event.date >= today,
    ).length

    return {
      totalSubjects: subjects.length,
      totalStudyMinutes,
      todayStudyMinutes,
      completedTasksCount,
      pendingTasksCount,
      upcomingEventsCount,
    }
  }, [subjects, tasks, sessions, events])

  const value = useMemo(
    () => ({
      subjects,
      tasks,
      sessions,
      events,
      stats,
      getSubjectById,
      addSubject,
      updateSubject,
      deleteSubject,
      addTask,
      updateTask,
      toggleTaskStatus,
      deleteTask,
      addSession,
      updateSession,
      deleteSession,
      addEvent,
      updateEvent,
      deleteEvent,
      resetDemoData,
    }),
    [
      subjects,
      tasks,
      sessions,
      events,
      stats,
      getSubjectById,
      addSubject,
      updateSubject,
      deleteSubject,
      addTask,
      updateTask,
      toggleTaskStatus,
      deleteTask,
      addSession,
      updateSession,
      deleteSession,
      addEvent,
      updateEvent,
      deleteEvent,
      resetDemoData,
    ],
  )

  return (
    <StudyDataContext.Provider value={value}>
      {children}
    </StudyDataContext.Provider>
  )
}
