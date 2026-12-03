import { useCallback, useEffect, useMemo, useState } from 'react'
import { StudyDataContext } from './contexts'
import {
  DEMO_STUDENT,
  mockEvents,
  mockSessions,
  mockSubjects,
  mockTasks,
} from '../data'
import { useAuth } from '../hooks/useAuth'
import { getTodayISO } from '../utils/dateUtils'
import { loadFromStorage, saveToStorage } from '../utils/storage'

const COLOR_HEX_MAP = {
  indigo: '#4F46E5',
  emerald: '#10B981',
  amber: '#F59E0B',
  rose: '#F43F5E',
  sky: '#0EA5E9',
  violet: '#8B5CF6',
}

function getUserStorageKeys(userId) {
  const prefix = `studyspace_data_${userId}`
  return {
    SUBJECTS: `${prefix}_subjects`,
    TASKS: `${prefix}_tasks`,
    SESSIONS: `${prefix}_sessions`,
    EVENTS: `${prefix}_events`,
  }
}

function getDefaultDataForUser(userId) {
  if (userId === DEMO_STUDENT.id) {
    return {
      subjects: mockSubjects,
      tasks: mockTasks,
      sessions: mockSessions,
      events: mockEvents,
    }
  }
  return {
    subjects: [],
    tasks: [],
    sessions: [],
    events: [],
  }
}

function loadUserWorkspace(userId) {
  if (!userId) {
    return {
      ownerId: null,
      subjects: [],
      tasks: [],
      sessions: [],
      events: [],
    }
  }

  const keys = getUserStorageKeys(userId)
  const defaults = getDefaultDataForUser(userId)

  return {
    ownerId: userId,
    subjects: loadFromStorage(keys.SUBJECTS, defaults.subjects),
    tasks: loadFromStorage(keys.TASKS, defaults.tasks),
    sessions: loadFromStorage(keys.SESSIONS, defaults.sessions),
    events: loadFromStorage(keys.EVENTS, defaults.events),
  }
}

export function StudyDataProvider({ children }) {
  const { user } = useAuth()
  const activeUserId = user?.id || null

  return (
    <ScopedStudyDataProvider
      key={activeUserId || 'guest'}
      activeUserId={activeUserId}
    >
      {children}
    </ScopedStudyDataProvider>
  )
}

function ScopedStudyDataProvider({ activeUserId, children }) {
  const [workspace, setWorkspace] = useState(() =>
    loadUserWorkspace(activeUserId),
  )

  // Persist workspace strictly under the active user's scoped keys
  useEffect(() => {
    if (!workspace.ownerId) {
      return
    }
    const keys = getUserStorageKeys(workspace.ownerId)
    saveToStorage(keys.SUBJECTS, workspace.subjects)
    saveToStorage(keys.TASKS, workspace.tasks)
    saveToStorage(keys.SESSIONS, workspace.sessions)
    saveToStorage(keys.EVENTS, workspace.events)
  }, [workspace])

  const { subjects, tasks, sessions, events } = workspace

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

    setWorkspace((prev) => ({
      ...prev,
      subjects: [newSubject, ...prev.subjects],
    }))
    return newSubject
  }, [])

  const updateSubject = useCallback((subjectId, updates) => {
    setWorkspace((prev) => ({
      ...prev,
      subjects: prev.subjects.map((subject) => {
        if (subject.id !== subjectId) return subject
        const nextColor = updates.color || subject.color
        return {
          ...subject,
          ...updates,
          color: nextColor,
          hexColor: updates.hexColor || COLOR_HEX_MAP[nextColor] || subject.hexColor,
        }
      }),
    }))
  }, [])

  const deleteSubject = useCallback((subjectId) => {
    setWorkspace((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((subject) => subject.id !== subjectId),
      tasks: prev.tasks.filter((task) => task.subjectId !== subjectId),
      events: prev.events.filter((event) => event.subjectId !== subjectId),
      sessions: prev.sessions.map((session) =>
        session.subjectId === subjectId ? { ...session, subjectId: null } : session,
      ),
    }))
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

    setWorkspace((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
    }))
    return newTask
  }, [])

  const updateTask = useCallback((taskId, updates) => {
    setWorkspace((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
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
    }))
  }, [])

  const toggleTaskStatus = useCallback((taskId) => {
    setWorkspace((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id !== taskId) return task
        const isCompleted = task.status === 'completed'
        return {
          ...task,
          status: isCompleted ? 'pending' : 'completed',
          completedAt: isCompleted ? null : getTodayISO(),
        }
      }),
    }))
  }, [])

  const deleteTask = useCallback((taskId) => {
    setWorkspace((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task.id !== taskId),
    }))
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

    setWorkspace((prev) => ({
      ...prev,
      sessions: [newSession, ...prev.sessions],
    }))
    return newSession
  }, [])

  const updateSession = useCallback((sessionId, updates) => {
    setWorkspace((prev) => ({
      ...prev,
      sessions: prev.sessions.map((session) =>
        session.id === sessionId ? { ...session, ...updates } : session,
      ),
    }))
  }, [])

  const deleteSession = useCallback((sessionId) => {
    setWorkspace((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((session) => session.id !== sessionId),
    }))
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

    setWorkspace((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
    }))
    return newEvent
  }, [])

  const updateEvent = useCallback((eventId, updates) => {
    setWorkspace((prev) => ({
      ...prev,
      events: prev.events.map((event) =>
        event.id === eventId ? { ...event, ...updates } : event,
      ),
    }))
  }, [])

  const deleteEvent = useCallback((eventId) => {
    setWorkspace((prev) => ({
      ...prev,
      events: prev.events.filter((event) => event.id !== eventId),
    }))
  }, [])

  // --- Reset helper for current user ---
  const resetDemoData = useCallback(() => {
    if (!activeUserId) return
    const defaults = getDefaultDataForUser(activeUserId)
    setWorkspace({
      ownerId: activeUserId,
      ...defaults,
    })
  }, [activeUserId])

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
