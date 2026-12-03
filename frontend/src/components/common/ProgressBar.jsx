import { getSubjectColorTheme } from '../../utils/subjectColors'

export function ProgressBar({
  value = 0,
  color = 'indigo',
  size = 'md',
  className = '',
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)))
  const theme = getSubjectColorTheme(color)
  const heightClass = size === 'sm' ? 'h-1.5' : 'h-2'

  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-slate-100 ${heightClass} ${className}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
