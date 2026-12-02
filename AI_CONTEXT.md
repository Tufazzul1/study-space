# Study Space — AI & Developer Context

> Last Updated: 2026-12-03  
> Current Phase: Phase 1 — Step 1.2 Dummy Data & Client State complete (ready for Step 1.3: Reusable UI, Layouts & Routing)

## 1. Project Overview

**Study Space** is a student productivity and study management web application. It helps students organize their subjects, manage study tasks, track live or logged study sessions, monitor progress with analytics charts, plan schedules on a calendar, and manage their profile and preferences.

## 2. Development Strategy (Frontend-First)

We follow a strict **7-phase frontend-first** strategy:

1. **Phase 1:** Complete the frontend UI using realistic dummy data. *(Current)*
2. **Phase 2:** Complete all frontend pages, components, routing, and responsive design (desktop, tablet, mobile).
3. **Phase 3:** Develop the Node.js and Express backend. *(Do NOT start yet)*
4. **Phase 4:** Implement JWT authentication. *(Do NOT start yet)*
5. **Phase 5:** Connect MongoDB. *(Do NOT start yet)*
6. **Phase 6:** Integrate frontend with backend APIs. *(Do NOT start yet)*
7. **Phase 7:** Test and deploy the complete application.

**Important Rules:**
- **No backend code, database setup, or MongoDB connection** during Phases 1–2.
- All data during Phases 1–2 lives in structured dummy data files and client-side state (with optional `localStorage` persistence where helpful for interactive UI testing), wrapped behind clean service/hook abstractions so Phase 6 API integration with Axios requires minimal component changes.
- Communicate in **simple English** and explain implementations clearly.

## 3. Technology Stack (Frontend)

- **Framework:** React.js (`^19.3.1`, JavaScript `.jsx`)
- **Build Tool:** Vite (`^8.4.0`)
- **Styling:** Tailwind CSS v4 (`tailwindcss` + `@tailwindcss/vite` plugin, configured in `frontend/vite.config.js` and `frontend/src/index.css`)
- **Routing:** React Router DOM (`react-router-dom`)
- **HTTP Client:** Axios (install when needed, e.g., when preparing API service stubs or Phase 6)
- **Charts:** Recharts (for Progress Analytics & Dashboard charts)
- **Icons:** `lucide-react`
- **Linter:** `oxlint` (included via Vite template)

## 4. Planned Frontend Architecture

- **UI Layer (`pages/`, `components/`):** Presentational and container components styled with Tailwind CSS.
- **Routing Layer (`routes/`):** Public routes (`/`, `/login`, `/register`) and app shell routes (`/dashboard`, `/subjects`, `/tasks`, `/sessions`, `/analytics`, `/calendar`, `/profile`).
- **State & Context Layer (`context/`, `hooks/`):** React Context + custom hooks (`AuthContext` / `useAuth` for simulated login/register/logout/demo login/profile updates, and `StudyDataContext` / `useStudyData` for subjects, tasks, sessions, and calendar events CRUD with `localStorage` persistence). Context objects are kept in `src/context/contexts.js` for Vite Fast Refresh compatibility.
- **Data & Service Layer (`data/`, `services/`):** Realistic dummy datasets in `src/data/` and service functions in `src/services/` that return Promises/mock responses cleanly. In Phase 6, these service functions will swap to Axios calls without rewriting UI components.

## 5. UI Design System Summary

- **Style:** Clean, calm, modern academic workspace (inspired by Notion / Linear / modern ed-tech dashboards).
- **Color Palette:**
  - Primary Brand: Indigo (`#4F46E5` / `indigo-600`) for primary actions and active states
  - Secondary Accent: Teal/Emerald (`#0D9488` / `#10B981`) for completed tasks & streaks
  - Warning / Priority: Amber (`#F59E0B`) & Rose (`#EF4444`) for deadlines and high priority
  - Neutrals: Slate (`slate-50` background, `white` cards, `slate-200` borders, `slate-900` headings, `slate-600` body text)
- **Typography:** `Inter` (UI & body) + `Plus Jakarta Sans` (display headings) + `JetBrains Mono` / tabular numerals for timers and metrics.
- **Layout:** Sticky top navbar on public landing page; collapsible left sidebar + top header bar + responsive mobile drawer/bottom nav inside the authenticated app shell.
- **Responsive Breakpoints:** Mobile-first (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`).

## 6. Planned Folder Structure

```text
Study_Space/
├── AI_CONTEXT.md
├── TASKS.md
├── CHANGELOG.md
└── frontend/                  # Vite + React frontend app (initialized in Step 1.1)
    ├── index.html             # Loads Inter & Plus Jakarta Sans fonts
    ├── package.json
    ├── vite.config.js         # Configured with @vitejs/plugin-react and @tailwindcss/vite
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── assets/
        ├── components/
        │   ├── common/        # Button, Card, Badge, Modal, Input, EmptyState, Avatar
        │   ├── layout/        # AppLayout, Sidebar, Topbar, PublicNavbar, Footer
        │   ├── landing/       # Hero, Features, HowItWorks, Testimonials, CTA
        │   ├── dashboard/     # StatCard, TodayTasks, RecentSessions, WeeklyGoalCard
        │   ├── subjects/      # SubjectCard, SubjectFormModal
        │   ├── tasks/         # TaskItem, TaskFilters, TaskFormModal
        │   ├── sessions/      # StudyTimer, SessionLogList, LogSessionModal
        │   ├── analytics/     # StudyHoursChart, SubjectBreakdownChart, StreakCalendar
        │   └── calendar/      # CalendarGrid, EventList, ScheduleModal
        ├── context/           # contexts.js, AuthContext.jsx, StudyDataContext.jsx
        ├── data/              # mockStudents, mockSubjects, mockTasks, mockSessions, mockEvents
        ├── hooks/             # useAuth.js, useStudyData.js
        ├── pages/
        │   ├── public/        # LandingPage, LoginPage, RegisterPage
        │   └── app/           # DashboardPage, SubjectsPage, TasksPage, SessionsPage,
        │                      # AnalyticsPage, CalendarPage, ProfileSettingsPage
        ├── routes/            # AppRoutes.jsx
        ├── services/          # mockApi.js, subjectService.js, taskService.js, etc.
        └── utils/             # storage.js, dateUtils.js, formatTime.js, validators.js
```

## 7. Documentation Maintenance Protocol

- Update `TASKS.md` whenever a task starts or finishes.
- Update `CHANGELOG.md` for every meaningful milestone or feature added.
- Update `AI_CONTEXT.md` whenever architecture, routes, data shapes, or conventions evolve.
