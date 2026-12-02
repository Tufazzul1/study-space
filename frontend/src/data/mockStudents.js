export const DEMO_STUDENT = {
  id: 'stu-1',
  name: 'Alex Rahman',
  email: 'alex.rahman@studyspace.edu',
  password: 'password123',
  major: 'Computer Science',
  academicLevel: 'Undergraduate — Year 3',
  university: 'Metro State University',
  avatarInitials: 'AR',
  streakDays: 6,
  goals: {
    dailyHours: 4,
    weeklyHours: 24,
  },
  pomodoroSettings: {
    focusMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
  },
  notifications: {
    dailyReminder: true,
    taskDeadlines: true,
    weeklySummary: false,
  },
}

export const mockStudents = [
  DEMO_STUDENT,
  {
    id: 'stu-2',
    name: 'Sara Ahmed',
    email: 'sara.ahmed@studyspace.edu',
    password: 'password123',
    major: 'Software Engineering',
    academicLevel: 'Undergraduate — Year 2',
    university: 'Metro State University',
    avatarInitials: 'SA',
    streakDays: 4,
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
  },
]
