# Study Space — Development Roadmap & Tasks

> Strategy: **Frontend-First** (Phases 1 & 2 before any backend/MongoDB work)

---

## Phase 0: Planning & Documentation
- [x] Understand Study Space requirements and frontend-first strategy
- [x] Design frontend architecture, UI design system, pages, components, and folder structure
- [x] Create `AI_CONTEXT.md`, `TASKS.md`, and `CHANGELOG.md`
- [x] **User approval of plan before starting code**

---

## Phase 1: Core Frontend Setup, Design System & Shared UI (Dummy Data)

### 1.1 Project Initialization
- [x] Initialize React + Vite (JavaScript) app in `frontend/`
- [x] Install and configure Tailwind CSS, React Router DOM, and `lucide-react`
- [x] Configure Google Fonts (`Inter`, `Plus Jakarta Sans`) and global CSS design tokens in `src/index.css`
- [x] Set up folder structure (`components/`, `pages/`, `context/`, `data/`, `hooks/`, `routes/`, `services/`, `utils/`)

### 1.2 Dummy Data & Client State Layer
- [x] Create realistic dummy datasets (`mockStudents`, `mockSubjects`, `mockTasks`, `mockSessions`, `mockEvents`)
- [x] Create utility helpers (`storage.js`, `formatTime.js`, `dateUtils.js`, `validators.js`)
- [x] Create `AuthContext` (mock login/register/logout/demo login) and `StudyDataContext` (CRUD in memory + `localStorage`) + custom hooks (`useAuth`, `useStudyData`)

### 1.3 Reusable Common & Layout Components
- [ ] Build common UI primitives (`Button`, `Card`, `Badge`, `Input`, `Select`, `Modal`, `Avatar`, `ProgressBar`, `EmptyState`, `Toast`)
- [ ] Build public layout (`PublicNavbar`, `Footer`)
- [ ] Build app shell layout (`AppLayout`, collapsible `Sidebar`, `Topbar`, mobile navigation drawer)
- [ ] Set up `AppRoutes.jsx` with all routes and a clean 404 fallback page

---

## Phase 2: Complete Frontend Pages, Charts & Responsive Polish

### 2.1 Public & Auth Pages (UI Only)
- [ ] **Landing Page** (`/`) — Hero section, feature highlights, how-it-works preview, student benefits, CTA, responsive footer
- [ ] **Login Page** (`/login`) — Email/password form, validation messages, "Demo Login" shortcut, responsive split/card layout
- [ ] **Register Page** (`/register`) — Name, email, academic level/major, password fields, validation UI

### 2.2 Core Student Workspace Pages
- [ ] **Student Dashboard** (`/dashboard`) — Welcome banner, KPI stat cards (study hours, tasks due, active streak, subjects), today's priority tasks, quick timer widget, mini weekly chart, upcoming schedule
- [ ] **Subject Management** (`/subjects`) — Subject grid/list with color tags, credits/target hours, progress bar, search, Add/Edit/Delete subject modal
- [ ] **Study Task Management** (`/tasks`) — Task list & board/filter view (All, Today, Pending, Completed), filter by subject & priority, quick status toggle, Add/Edit/Delete task modal

### 2.3 Tracking, Analytics, Calendar & Profile
- [ ] **Study Session Tracking** (`/sessions`) — Interactive Pomodoro / stopwatch study timer linked to a subject/task, manual "Log Study Session" modal, session history table/cards
- [ ] **Progress Analytics** (`/analytics`) — Install Recharts; build weekly/monthly study hours bar/area chart, time-by-subject donut/pie chart, task completion trend, and study streak summary
- [ ] **Calendar & Scheduling** (`/calendar`) — Monthly/weekly calendar grid showing study sessions, exams, and task deadlines; day detail panel; Add/Edit study event modal
- [ ] **Profile & Settings** (`/profile`) — Student profile card, edit profile form, daily/weekly study goal preferences, timer defaults (Pomodoro durations), notification toggles (UI), mock password change UI

### 2.4 Responsive & Final Frontend QA
- [ ] Audit every page at Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px+`)
- [ ] Verify empty states, form validation, keyboard accessibility, and clean console (no errors/warnings)
- [ ] Add `axios` service layer stubs ready for Phase 6 backend integration

---

## Future Phases (DO NOT START YET)
- **Phase 3:** Node.js & Express backend setup and REST API routes
- **Phase 4:** JWT authentication (register, login, protected routes)
- **Phase 5:** MongoDB & Mongoose schemas/models connection
- **Phase 6:** Frontend-to-backend API integration using Axios
- **Phase 7:** End-to-end testing and deployment
