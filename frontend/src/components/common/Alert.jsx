import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

const ALERT_STYLES = {
  error: {
    container: 'border-rose-200 bg-rose-50 text-rose-800',
    icon: AlertCircle,
    iconColor: 'text-rose-500',
  },
  success: {
    container: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    icon: CheckCircle2,
    iconColor: 'text-emerald-500',
  },
  info: {
    container: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    icon: Info,
    iconColor: 'text-indigo-500',
  },
}

export function Alert({ tone = 'error', children, className = '' }) {
  if (!children) return null
  const config = ALERT_STYLES[tone] || ALERT_STYLES.error
  const Icon = config.icon

  return (
    <div
      role="alert"
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium sm:text-sm ${config.container} ${className}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.iconColor}`} />
      <span>{children}</span>
    </div>
  )
}
