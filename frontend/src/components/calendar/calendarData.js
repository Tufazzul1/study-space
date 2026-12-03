import { getRelativeDateISO, getTodayISO } from '../../utils/dateUtils'

export function toLocalISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getMonthDateISO(monthOffset = 0, dayOfMonth = 1) {
  const now = new Date()
  const targetMonthStart = new Date(
    now.getFullYear(),
    now.getMonth() + monthOffset,
    1,
  )
  const daysInTargetMonth = new Date(
    targetMonthStart.getFullYear(),
    targetMonthStart.getMonth() + 1,
    0,
  ).getDate()
  const safeDay = Math.max(1, Math.min(dayOfMonth, daysInTargetMonth))
  const targetDate = new Date(
    targetMonthStart.getFullYear(),
    targetMonthStart.getMonth(),
    safeDay,
  )
  return toLocalISODate(targetDate)
}

export const EVENT_TYPE_CONFIG = {
  exam: {
    label: 'Exam',
    pluralLabel: 'Exams',
    dot: 'bg-rose-500',
    badge: 'border-rose-200 bg-rose-50 text-rose-700',
    pill: 'border-rose-200/80 bg-rose-50 text-rose-700',
  },
  deadline: {
    label: 'Deadline',
    pluralLabel: 'Deadlines',
    dot: 'bg-amber-500',
    badge: 'border-amber-200 bg-amber-50 text-amber-700',
    pill: 'border-amber-200/80 bg-amber-50 text-amber-700',
  },
  task: {
    label: 'Study Task',
    pluralLabel: 'Study Tasks',
    dot: 'bg-indigo-500',
    badge: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    pill: 'border-indigo-200/80 bg-indigo-50 text-indigo-700',
  },
  study: {
    label: 'Study Block',
    pluralLabel: 'Study Blocks',
    dot: 'bg-emerald-500',
    badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    pill: 'border-emerald-200/80 bg-emerald-50 text-emerald-700',
  },
}

export const CALENDAR_SUBJECTS = [
  {
    id: 'sub-1',
    code: 'CS-301',
    name: 'Data Structures & Algorithms',
    color: 'indigo',
  },
  {
    id: 'sub-2',
    code: 'CS-315',
    name: 'Database Management Systems',
    color: 'emerald',
  },
  {
    id: 'sub-3',
    code: 'MATH-204',
    name: 'Linear Algebra',
    color: 'amber',
  },
  {
    id: 'sub-4',
    code: 'CS-340',
    name: 'Operating Systems',
    color: 'rose',
  },
  {
    id: 'sub-5',
    code: 'ENG-210',
    name: 'Technical Writing',
    color: 'sky',
  },
]

export const INITIAL_CALENDAR_EVENTS = [
  {
    id: 'cal-evt-1',
    title: 'Algorithms Practice: Shortest Path & BFS',
    category: 'study',
    subjectId: 'sub-1',
    date: getTodayISO(),
    startTime: '18:30',
    endTime: '20:00',
    location: 'Home Study Desk',
    notes: 'Focus on weighted graph edge cases and complexity proofs.',
  },
  {
    id: 'cal-evt-2',
    title: 'DBMS Lab 4 ER Diagram Submission',
    category: 'deadline',
    subjectId: 'sub-2',
    date: getTodayISO(),
    startTime: '23:59',
    endTime: '23:59',
    location: 'Course Portal',
    notes: 'Upload normalized 3NF schema PDF before midnight.',
  },
  {
    id: 'cal-evt-3',
    title: 'Linear Algebra Quiz 3',
    category: 'exam',
    subjectId: 'sub-3',
    date: getRelativeDateISO(3),
    startTime: '10:00',
    endTime: '11:00',
    location: 'Science Hall 204',
    notes: 'Covers eigenvalues, eigenvectors, and diagonalization.',
  },
  {
    id: 'cal-evt-4',
    title: 'Data Structures Midterm Exam',
    category: 'exam',
    subjectId: 'sub-1',
    date: getMonthDateISO(0, 14),
    startTime: '09:30',
    endTime: '11:30',
    location: 'Main Exam Hall A',
    notes: 'Closed-book exam covering trees, heaps, and graph traversals.',
  },
  {
    id: 'cal-evt-5',
    title: 'Technical Writing Proposal Draft Due',
    category: 'deadline',
    subjectId: 'sub-5',
    date: getMonthDateISO(0, 18),
    startTime: '17:00',
    endTime: '17:00',
    location: 'LMS Drop Box',
    notes: 'Submit 2-page architecture proposal for peer feedback.',
  },
  {
    id: 'cal-evt-6',
    title: 'Operating Systems Final Assessment',
    category: 'exam',
    subjectId: 'sub-4',
    date: getMonthDateISO(0, 22),
    startTime: '14:00',
    endTime: '16:00',
    location: 'Engineering Block B-12',
    notes: 'CPU scheduling, deadlocks, and virtual memory paging.',
  },
  {
    id: 'cal-evt-7',
    title: 'Database Indexing Lab Deadline',
    category: 'deadline',
    subjectId: 'sub-2',
    date: getMonthDateISO(0, 26),
    startTime: '23:59',
    endTime: '23:59',
    location: 'GitHub Classroom',
    notes: 'Push B+ tree benchmark report and SQL query plans.',
  },
  {
    id: 'cal-evt-8',
    title: 'Semester Review Study Group',
    category: 'study',
    subjectId: 'sub-3',
    date: getMonthDateISO(-1, 24),
    startTime: '15:00',
    endTime: '16:30',
    location: 'Central Library Room 3B',
    notes: 'Reviewed matrix transformations and basis problems.',
  },
  {
    id: 'cal-evt-9',
    title: 'Winter Project Kickoff Milestone',
    category: 'deadline',
    subjectId: 'sub-1',
    date: getMonthDateISO(1, 8),
    startTime: '18:00',
    endTime: '18:00',
    location: 'Course Portal',
    notes: 'Submit team milestone plan and repository link.',
  },
  {
    id: 'cal-evt-10',
    title: 'Operating Systems Diagnostic Exam',
    category: 'exam',
    subjectId: 'sub-4',
    date: getMonthDateISO(1, 15),
    startTime: '10:30',
    endTime: '12:00',
    location: 'Room CS-108',
    notes: 'Concurrency and semaphore synchronization problems.',
  },
]

export const INITIAL_CALENDAR_TASKS = [
  {
    id: 'cal-task-1',
    title: 'Solve 5 Dijkstra & BFS graph problems',
    subjectId: 'sub-1',
    dueDate: getTodayISO(),
    priority: 'high',
    status: 'pending',
    estimatedMinutes: 90,
    description: 'Complete weighted and unweighted graph practice exercises.',
  },
  {
    id: 'cal-task-2',
    title: 'Review eigenvalues & eigenvectors lecture notes',
    subjectId: 'sub-3',
    dueDate: getRelativeDateISO(1),
    priority: 'medium',
    status: 'pending',
    estimatedMinutes: 50,
    description: 'Work through examples 1–8 from Chapter 5 slides.',
  },
  {
    id: 'cal-task-3',
    title: 'Summarize deadlock prevention methods',
    subjectId: 'sub-4',
    dueDate: getRelativeDateISO(2),
    priority: 'medium',
    status: 'pending',
    estimatedMinutes: 45,
    description: 'Compare Banker’s algorithm and resource ordering.',
  },
  {
    id: 'cal-task-4',
    title: 'Complete SQL joins & indexing worksheet',
    subjectId: 'sub-2',
    dueDate: getMonthDateISO(0, 10),
    priority: 'high',
    status: 'completed',
    estimatedMinutes: 60,
    description: 'Verify query execution plans on sample tables.',
  },
  {
    id: 'cal-task-5',
    title: 'Prepare Data Structures midterm formula sheet',
    subjectId: 'sub-1',
    dueDate: getMonthDateISO(0, 13),
    priority: 'high',
    status: 'pending',
    estimatedMinutes: 75,
    description: 'Summarize tree rotations, heap operations, and Big-O bounds.',
  },
  {
    id: 'cal-task-6',
    title: 'Proofread technical architecture outline',
    subjectId: 'sub-5',
    dueDate: getMonthDateISO(0, 18),
    priority: 'low',
    status: 'pending',
    estimatedMinutes: 35,
    description: 'Check clarity, headings, and concise executive summary.',
  },
  {
    id: 'cal-task-7',
    title: 'Practice virtual memory page replacement problems',
    subjectId: 'sub-4',
    dueDate: getMonthDateISO(0, 21),
    priority: 'high',
    status: 'pending',
    estimatedMinutes: 70,
    description: 'Compare FIFO, LRU, and Optimal page fault counts.',
  },
  {
    id: 'cal-task-8',
    title: 'Outline next semester study goals',
    subjectId: 'sub-5',
    dueDate: getMonthDateISO(1, 5),
    priority: 'low',
    status: 'pending',
    estimatedMinutes: 30,
    description: 'Draft weekly time allocation across upcoming courses.',
  },
]
