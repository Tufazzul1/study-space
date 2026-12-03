import { StudySessionsSection } from '../../components/sessions/StudySessionsSection'
import { useStudyData } from '../../hooks/useStudyData'

export function SessionsPage() {
  const { subjects, sessions, addSession } = useStudyData()

  return (
    <StudySessionsSection
      subjects={subjects}
      sessions={sessions}
      onAddSession={addSession}
    />
  )
}
