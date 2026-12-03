import { CalendarSection } from '../../components/calendar/CalendarSection'
import { useStudyData } from '../../hooks/useStudyData'

export function CalendarPage() {
  const { subjects, events, tasks, toggleTaskStatus } = useStudyData()

  return (
    <CalendarSection
      subjects={subjects}
      events={events}
      tasks={tasks}
      onToggleTask={toggleTaskStatus}
    />
  )
}
