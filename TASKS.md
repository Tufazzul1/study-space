# Study Space — Development Roadmap & Tasks

> Strategy: **Frontend-First** (Public UI -> Auth UI -> Firebase Auth [upon approval] -> Authenticated Dashboard & Pages -> Express + MongoDB Backend)

---

## Phase 0 & 1: Foundation (Completed)
- [x] Understand requirements, architecture, and design system
- [x] Initialize React + Vite (JavaScript) + Tailwind CSS + React Router DOM + `lucide-react` in `frontend/`
- [x] Create planned `src/` folder structure
- [x] Create utility helpers (`storage.js`, `dateUtils.js`, `formatTime.js`, `validators.js`)
- [x] Create realistic dummy datasets (`mockStudents`, `mockSubjects`, `mockTasks`, `mockSessions`, `mockEvents`)
- [x] Create `AuthContext` & `StudyDataContext` with `localStorage` persistence

---

## Phase 2A: Reusable UI & Public Website (Before Login)
- [x] Explain updated architecture & roadmap and update docs (awaiting approval to begin coding)
- [x] Build shared common UI primitives (`BrandLogo`, `Button`, `Badge`, `SectionHeader`)
- [x] Build `PublicNavbar` (Study Space logo, Home, About, Features, How It Works, Login, Sign Up, responsive mobile menu) and `Footer` (useful links & copyright)
- [x] Build **Landing Page** (`/`):
  - [x] Hero section (headline, description, custom UI illustration, Get Started CTA)
  - [x] About Study Space section
  - [x] Features section (Task Management, Study Timer, Subject Management, Progress Analytics, Calendar, Streaks & Smart Tips)
  - [x] How It Works section (3-step workflow)
  - [x] Final Call-to-Action section
- [x] Wire `/`, `/login`, and `/register` placeholder routes in `AppRoutes.jsx` and verify lint/build across mobile, tablet, and desktop layouts

---

## Phase 2B: Login / Sign Up UI, Route Guards & Per-User Data Isolation
- [ ] Refactor `StudyDataContext` to isolate all data strictly by active `userId` (`studyspace_data_<userId>_*`) so users never share or mix data
- [ ] Build `ProtectedRoute` (redirect unauthenticated -> `/login`) and `PublicOnlyRoute` (redirect authenticated -> `/dashboard`)
- [ ] Build **Login Page** (`/login`) UI with email/password validation, error feedback, and Demo Student option
- [ ] Build **Sign Up Page** (`/register`) UI with name, email, major/level, password validation, and redirect to Dashboard
- [ ] Prepare `services/authService.js` abstraction interface ready for Firebase Authentication

---

## Phase 2C: Firebase Authentication Integration *(WAIT FOR USER APPROVAL)*
- [ ] Install `firebase` SDK and configure `src/services/firebase.js` (using environment variables)
- [ ] Connect Email & Password Sign Up, Login, Logout, and `onAuthStateChanged` session listener in `AuthContext`
- [ ] Verify `ProtectedRoute` / `PublicOnlyRoute` redirects and per-user data isolation across multiple test accounts

---

## Phase 2D: Authenticated Student Dashboard & Workspace Pages
- [ ] Build authenticated `AppLayout` with **dark navy sidebar**, top header bar, active route indicator, logout action, and responsive mobile drawer
- [ ] Build **Student Dashboard** (`/dashboard`):
  - [ ] AI Study Recommendations card
  - [ ] Priority Tasks widget
  - [ ] Study Session Timer widget
  - [ ] Subject Progress Cards
  - [ ] Tasks Progress & Study Streak tracker
- [ ] Build **Subject Management** (`/subjects`) — Grid/list, color tags, progress, Add/Edit/Delete modal
- [ ] Build **Study Task Management** (`/tasks`) — Filter by status/subject/priority, quick toggle, Add/Edit/Delete modal
- [ ] Build **Study Session Tracking** (`/sessions`) — Full Pomodoro & Stopwatch timer, manual session log modal, session history
- [ ] Build **Progress Analytics** (`/analytics`) — Install Recharts; weekly study hours chart, subject breakdown chart, streak & completion insights
- [ ] Build **Calendar & Scheduling** (`/calendar`) — Monthly/weekly calendar, deadlines/exams/study blocks, Add/Edit event modal
- [ ] Build **Profile & Settings** (`/profile`) — Student profile info, study goals, Pomodoro defaults, notification preferences
- [ ] Complete responsive QA across Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px+`)

---

## Future Phases (DO NOT START YET)
- **Phase 3:** Node.js & Express backend setup and REST API routes
- **Phase 4:** Firebase ID token verification middleware in Express (`firebase-admin`)
- **Phase 5:** MongoDB & Mongoose schemas scoped by `firebaseUid` (**no Firestore** unless approved)
- **Phase 6:** Frontend-to-backend Axios integration
- **Phase 7:** End-to-end testing and deployment
