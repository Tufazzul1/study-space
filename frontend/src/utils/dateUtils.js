/**
 * Returns a YYYY-MM-DD date string shifted by `offsetDays` from today.
 * Using local calendar date prevents timezone shifts when testing in different regions.
 */
export function getRelativeDateISO(offsetDays = 0) {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getTodayISO() {
  return getRelativeDateISO(0)
}

/**
 * Formats a YYYY-MM-DD string into a readable label like "Dec 3, 2026".
 */
export function formatDisplayDate(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-').map(Number)
  const localDate = new Date(year, month - 1, day)

  return localDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Returns a friendly relative label ("Today", "Tomorrow", "Yesterday") or short date.
 */
export function getFriendlyDateLabel(dateStr) {
  if (!dateStr) return ''
  if (dateStr === getRelativeDateISO(0)) return 'Today'
  if (dateStr === getRelativeDateISO(1)) return 'Tomorrow'
  if (dateStr === getRelativeDateISO(-1)) return 'Yesterday'

  const [year, month, day] = dateStr.split('-').map(Number)
  const localDate = new Date(year, month - 1, day)

  return localDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}
