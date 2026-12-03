import { useMemo, useState } from 'react'
import { CheckSquare, Plus } from 'lucide-react'
import { Button } from '../../components/common/Button'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { EmptyState } from '../../components/common/EmptyState'
import { TaskFilters } from '../../components/tasks/TaskFilters'
import { TaskFormModal } from '../../components/tasks/TaskFormModal'
import { TaskItem } from '../../components/tasks/TaskItem'
import { useStudyData } from '../../hooks/useStudyData'
import { getTodayISO } from '../../utils/dateUtils'

export function TasksPage() {
  const {
    subjects,
    tasks,
    getSubjectById,
    addTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
  } = useStudyData()

  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [taskToDelete, setTaskToDelete] = useState(null)

  const today = getTodayISO()

  const counts = useMemo(
    () => ({
      all: tasks.length,
      pending: tasks.filter((task) => task.status !== 'completed').length,
      completed: tasks.filter((task) => task.status === 'completed').length,
      today: tasks.filter((task) => task.dueDate === today).length,
    }),
    [tasks, today],
  )

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return tasks.filter((task) => {
      if (activeTab === 'pending' && task.status === 'completed') return false
      if (activeTab === 'completed' && task.status !== 'completed') return false
      if (activeTab === 'today' && task.dueDate !== today) return false

      if (subjectFilter !== 'all' && task.subjectId !== subjectFilter) {
        return false
      }

      if (query) {
        const matchesTitle = task.title.toLowerCase().includes(query)
        const matchesDesc = task.description?.toLowerCase().includes(query)
        if (!matchesTitle && !matchesDesc) return false
      }

      return true
    })
  }, [tasks, activeTab, subjectFilter, searchQuery, today])

  const openAddModal = () => {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  const openEditModal = (task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const handleSaveTask = (formPayload) => {
    if (editingTask) {
      updateTask(editingTask.id, formPayload)
    } else {
      addTask(formPayload)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Study Tasks
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Track assignments, set priorities, and check off completed study items.
          </p>
        </div>

        <Button type="button" variant="primary" size="md" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Filters */}
      <TaskFilters
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        counts={counts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        subjectFilter={subjectFilter}
        onSubjectFilterChange={setSubjectFilter}
        subjects={subjects}
      />

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title={
            tasks.length === 0
              ? 'No study tasks yet'
              : 'No tasks match your current filters'
          }
          description={
            tasks.length === 0
              ? 'Add your first study task to stay ahead of upcoming deadlines.'
              : 'Try switching filter tabs or clearing the search box.'
          }
          action={
            tasks.length === 0 && (
              <Button type="button" variant="primary" size="sm" onClick={openAddModal}>
                <Plus className="h-4 w-4" />
                Create First Task
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              subject={getSubjectById(task.subjectId)}
              onToggleStatus={toggleTaskStatus}
              onEdit={openEditModal}
              onDelete={setTaskToDelete}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Task Modal */}
      {isFormOpen && (
        <TaskFormModal
          key={editingTask?.id || 'new-task'}
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false)
            setEditingTask(null)
          }}
          onSave={handleSaveTask}
          subjects={subjects}
          initialTask={editingTask}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => {
          if (taskToDelete) {
            deleteTask(taskToDelete.id)
          }
        }}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"?`}
        confirmLabel="Delete Task"
      />
    </div>
  )
}
