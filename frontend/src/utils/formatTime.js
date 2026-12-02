/**
 * Converts a duration in minutes into a readable label like "1h 45m" or "35m".
 */
export function formatMinutesToDuration(totalMinutes = 0) {
  const safeMinutes = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(safeMinutes / 60)
  const minutes = safeMinutes % 60

  if (hours === 0) return `${minutes}m`
  if (minutes === 0) return `${hours}h`
  return `${hours}h ${minutes}m`
}

/**
 * Converts minutes into decimal hours rounded to 1 decimal place (e.g., 90 -> 1.5).
 */
export function minutesToDecimalHours(totalMinutes = 0) {
  return Number((Math.max(0, totalMinutes) / 60).toFixed(1))
}

/**
 * Formats seconds into MM:SS or HH:MM:SS for the study timer display.
 */
export function formatTimerSeconds(totalSeconds = 0) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds))
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const seconds = safeSeconds % 60

  const pad = (value) => String(value).padStart(2, '0')

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
  }
  return `${pad(minutes)}:${pad(seconds)}`
}
