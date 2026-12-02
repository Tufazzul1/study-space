import { useContext } from 'react'
import { StudyDataContext } from '../context/contexts'

export function useStudyData() {
  const context = useContext(StudyDataContext)
  if (!context) {
    throw new Error('useStudyData must be used inside a StudyDataProvider')
  }
  return context
}
