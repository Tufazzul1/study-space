import { useMemo, useState } from 'react'
import { BookOpen, Plus, Search } from 'lucide-react'
import { Button } from '../../components/common/Button'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { EmptyState } from '../../components/common/EmptyState'
import { SubjectCard } from '../../components/subjects/SubjectCard'
import { SubjectFormModal } from '../../components/subjects/SubjectFormModal'
import { useStudyData } from '../../hooks/useStudyData'

export function SubjectsPage() {
  const { subjects, tasks, sessions, addSubject, updateSubject, deleteSubject } =
    useStudyData()

  const [searchQuery, setSearchQuery] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState(null)
  const [subjectToDelete, setSubjectToDelete] = useState(null)

  const filteredSubjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return subjects
    return subjects.filter(
      (subject) =>
        subject.name.toLowerCase().includes(query) ||
        subject.code.toLowerCase().includes(query) ||
        subject.instructor?.toLowerCase().includes(query),
    )
  }, [subjects, searchQuery])

  const openAddModal = () => {
    setEditingSubject(null)
    setIsFormOpen(true)
  }

  const openEditModal = (subject) => {
    setEditingSubject(subject)
    setIsFormOpen(true)
  }

  const handleSaveSubject = (formPayload) => {
    if (editingSubject) {
      updateSubject(editingSubject.id, formPayload)
    } else {
      addSubject(formPayload)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            My Subjects
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Organize your courses, weekly study hour goals, and topic progress.
          </p>
        </div>

        <Button type="button" variant="primary" size="md" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Subject
        </Button>
      </div>

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by course name, code, or instructor..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
        />
      </div>

      {/* Subject cards grid */}
      {filteredSubjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title={
            subjects.length === 0
              ? 'No subjects added yet'
              : 'No matching subjects found'
          }
          description={
            subjects.length === 0
              ? 'Create your first subject to organize tasks and track study progress.'
              : 'Try searching with a different course name or code.'
          }
          action={
            subjects.length === 0 && (
              <Button type="button" variant="primary" size="sm" onClick={openAddModal}>
                <Plus className="h-4 w-4" />
                Add First Subject
              </Button>
            )
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredSubjects.map((subject) => {
            const loggedMinutes = sessions
              .filter((session) => session.subjectId === subject.id)
              .reduce(
                (sum, session) => sum + (Number(session.durationMinutes) || 0),
                0,
              )
            const pendingTasksCount = tasks.filter(
              (task) =>
                task.subjectId === subject.id && task.status !== 'completed',
            ).length

            return (
              <SubjectCard
                key={subject.id}
                subject={subject}
                loggedMinutes={loggedMinutes}
                pendingTasksCount={pendingTasksCount}
                onEdit={openEditModal}
                onDelete={setSubjectToDelete}
              />
            )
          })}
        </div>
      )}

      {/* Add / Edit Subject Modal */}
      {isFormOpen && (
        <SubjectFormModal
          key={editingSubject?.id || 'new-subject'}
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false)
            setEditingSubject(null)
          }}
          onSave={handleSaveSubject}
          initialSubject={editingSubject}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(subjectToDelete)}
        onClose={() => setSubjectToDelete(null)}
        onConfirm={() => {
          if (subjectToDelete) {
            deleteSubject(subjectToDelete.id)
          }
        }}
        title="Delete Subject"
        message={`Are you sure you want to delete "${subjectToDelete?.name}"? Any tasks and events linked to this subject will also be removed.`}
        confirmLabel="Delete Subject"
      />
    </div>
  )
}
