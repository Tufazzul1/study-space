import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './contexts'
import { DEMO_STUDENT, mockStudents } from '../data'
import { loadFromStorage, removeFromStorage, saveToStorage } from '../utils/storage'

const STORAGE_KEYS = {
  ACTIVE_USER: 'studyspace_auth_user',
  USERS_LIST: 'studyspace_users',
}

function sanitizeUser(student) {
  if (!student) return null
  const { password: _password, ...safeStudent } = student
  return safeStudent
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'ST'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() =>
    loadFromStorage(STORAGE_KEYS.USERS_LIST, mockStudents),
  )
  const [user, setUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_USER, null),
  )

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.USERS_LIST, users)
  }, [users])

  useEffect(() => {
    if (user) {
      saveToStorage(STORAGE_KEYS.ACTIVE_USER, user)
    } else {
      removeFromStorage(STORAGE_KEYS.ACTIVE_USER)
    }
  }, [user])

  const login = useCallback(
    ({ email = '', password = '' }) => {
      const normalizedEmail = email.trim().toLowerCase()
      const matchedUser = users.find(
        (student) =>
          student.email.toLowerCase() === normalizedEmail &&
          student.password === password,
      )

      if (!matchedUser) {
        return {
          success: false,
          error: 'Invalid email or password. Try the Demo Student login button.',
        }
      }

      const safeUser = sanitizeUser(matchedUser)
      setUser(safeUser)
      return { success: true, user: safeUser }
    },
    [users],
  )

  const loginAsDemo = useCallback(() => {
    const existingDemo =
      users.find((student) => student.id === DEMO_STUDENT.id) || DEMO_STUDENT
    const safeUser = sanitizeUser(existingDemo)
    setUser(safeUser)
    return { success: true, user: safeUser }
  }, [users])

  const register = useCallback(
    ({
      name = '',
      email = '',
      password = '',
      major = 'General Studies',
      academicLevel = 'Undergraduate',
      university = 'Study Space University',
    }) => {
      const normalizedEmail = email.trim().toLowerCase()
      const emailExists = users.some(
        (student) => student.email.toLowerCase() === normalizedEmail,
      )

      if (emailExists) {
        return {
          success: false,
          error: 'An account with this email already exists.',
        }
      }

      const newStudent = {
        id: `stu-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        password,
        major: major.trim() || 'General Studies',
        academicLevel: academicLevel.trim() || 'Undergraduate',
        university: university.trim() || 'Study Space University',
        avatarInitials: getInitials(name),
        streakDays: 1,
        goals: {
          dailyHours: 3,
          weeklyHours: 18,
        },
        pomodoroSettings: {
          focusMinutes: 25,
          shortBreakMinutes: 5,
          longBreakMinutes: 15,
        },
        notifications: {
          dailyReminder: true,
          taskDeadlines: true,
          weeklySummary: true,
        },
      }

      setUsers((prev) => [...prev, newStudent])
      const safeUser = sanitizeUser(newStudent)
      setUser(safeUser)
      return { success: true, user: safeUser }
    },
    [users],
  )

  const updateProfile = useCallback((updates) => {
    setUser((prevUser) => {
      if (!prevUser) return null

      const mergedUser = {
        ...prevUser,
        ...updates,
        avatarInitials: updates.name
          ? getInitials(updates.name)
          : prevUser.avatarInitials,
        goals: {
          ...prevUser.goals,
          ...(updates.goals || {}),
        },
        pomodoroSettings: {
          ...prevUser.pomodoroSettings,
          ...(updates.pomodoroSettings || {}),
        },
        notifications: {
          ...prevUser.notifications,
          ...(updates.notifications || {}),
        },
      }

      setUsers((prevUsers) =>
        prevUsers.map((student) =>
          student.id === prevUser.id ? { ...student, ...mergedUser } : student,
        ),
      )

      return mergedUser
    })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      loginAsDemo,
      register,
      updateProfile,
      logout,
    }),
    [user, login, loginAsDemo, register, updateProfile, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
