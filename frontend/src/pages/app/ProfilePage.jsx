import { useState } from 'react'
import { LogOut, RefreshCw, Shield } from 'lucide-react'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { AccountSummaryCard } from '../../components/profile/AccountSummaryCard'
import { ProfileInfoForm } from '../../components/profile/ProfileInfoForm'
import { StudyPreferencesForm } from '../../components/profile/StudyPreferencesForm'
import { DEMO_STUDENT } from '../../data'
import { useAuth } from '../../hooks/useAuth'
import { useStudyData } from '../../hooks/useStudyData'

export function ProfilePage() {
  const { user, updateProfile, logout } = useAuth()
  const { stats, sessions, resetDemoData } = useStudyData()
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)

  const isDemoUser = user?.id === DEMO_STUDENT.id

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Profile & Settings
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Manage your student profile, study goals, and workspace preferences.
        </p>
      </div>

      {/* Account Overview Banner */}
      <AccountSummaryCard
        user={user}
        stats={stats}
        sessionsCount={sessions.length}
      />

      {/* Profile + Preferences Forms */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <ProfileInfoForm
            key={`info-${user?.id || 'guest'}`}
            user={user}
            onSave={updateProfile}
          />

          {/* Account Status & Session Controls */}
          <Card>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Shield className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900">
                  Account & Workspace Session
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Your account and study records are currently stored locally in this browser per user ID. Firebase Authentication and cloud sync will be added in a future phase.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setConfirmResetOpen(true)}
                  >
                    <RefreshCw className="h-4 w-4" />
                    {isDemoUser ? 'Restore Demo Data' : 'Clear Workspace Data'}
                  </Button>

                  <Button type="button" variant="secondary" size="sm" onClick={logout}>
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-6">
          <StudyPreferencesForm
            key={`prefs-${user?.id || 'guest'}`}
            user={user}
            onSave={updateProfile}
          />
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        onConfirm={resetDemoData}
        title={isDemoUser ? 'Restore Demo Study Data' : 'Clear Workspace Data'}
        message={
          isDemoUser
            ? 'This will restore the default Demo Student subjects, tasks, study sessions, and calendar events.'
            : 'This will remove all subjects, tasks, study sessions, and calendar events from your current local workspace.'
        }
        confirmLabel={isDemoUser ? 'Restore Demo Data' : 'Clear Data'}
      />
    </div>
  )
}
