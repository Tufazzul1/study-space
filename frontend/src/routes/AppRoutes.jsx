import { ArrowLeft, Wrench } from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'
import { AppLayout } from '../components/layout/AppLayout'
import { DashboardPage } from '../pages/app/DashboardPage'
import { SubjectsPage } from '../pages/app/SubjectsPage'
import { TasksPage } from '../pages/app/TasksPage'
import { LandingPage } from '../pages/public/LandingPage'
import { LoginPage } from '../pages/public/LoginPage'
import { RegisterPage } from '../pages/public/RegisterPage'
import { ProtectedRoute } from './ProtectedRoute'
import { PublicOnlyRoute } from './PublicOnlyRoute'

function WorkspaceSectionPlaceholder({ title, description }) {
  return (
    <EmptyState
      icon={Wrench}
      title={title}
      description={description}
      action={
        <Button to="/dashboard" variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      }
    />
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/subjects" element={<SubjectsPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route
            path="/sessions"
            element={
              <WorkspaceSectionPlaceholder
                title="Study Sessions"
                description="Full Pomodoro, stopwatch, and session history page will be added in an upcoming phase."
              />
            }
          />
          <Route
            path="/analytics"
            element={
              <WorkspaceSectionPlaceholder
                title="Progress Analytics"
                description="Analytics and teammate-owned Study Streak / Weekly Summary modules connect here."
              />
            }
          />
          <Route
            path="/calendar"
            element={
              <WorkspaceSectionPlaceholder
                title="Calendar & Scheduling"
                description="Reserved for the teammate-managed Calendar component."
              />
            }
          />
          <Route
            path="/profile"
            element={
              <WorkspaceSectionPlaceholder
                title="Profile & Settings"
                description="Student profile and study preferences page will be added in an upcoming phase."
              />
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
