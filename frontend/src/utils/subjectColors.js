export const SUBJECT_COLOR_MAP = {
  indigo: {
    label: 'Indigo',
    bar: 'bg-indigo-600',
    dot: 'bg-indigo-500',
    softBg: 'bg-indigo-50',
    softText: 'text-indigo-700',
    border: 'border-indigo-200',
  },
  emerald: {
    label: 'Emerald',
    bar: 'bg-emerald-500',
    dot: 'bg-emerald-500',
    softBg: 'bg-emerald-50',
    softText: 'text-emerald-700',
    border: 'border-emerald-200',
  },
  amber: {
    label: 'Amber',
    bar: 'bg-amber-500',
    dot: 'bg-amber-500',
    softBg: 'bg-amber-50',
    softText: 'text-amber-700',
    border: 'border-amber-200',
  },
  rose: {
    label: 'Rose',
    bar: 'bg-rose-500',
    dot: 'bg-rose-500',
    softBg: 'bg-rose-50',
    softText: 'text-rose-700',
    border: 'border-rose-200',
  },
  sky: {
    label: 'Sky',
    bar: 'bg-sky-500',
    dot: 'bg-sky-500',
    softBg: 'bg-sky-50',
    softText: 'text-sky-700',
    border: 'border-sky-200',
  },
  violet: {
    label: 'Violet',
    bar: 'bg-violet-500',
    dot: 'bg-violet-500',
    softBg: 'bg-violet-50',
    softText: 'text-violet-700',
    border: 'border-violet-200',
  },
}

export const SUBJECT_COLOR_OPTIONS = Object.entries(SUBJECT_COLOR_MAP).map(
  ([value, config]) => ({
    value,
    label: config.label,
    dotClass: config.dot,
  }),
)

export function getSubjectColorTheme(color = 'indigo') {
  return SUBJECT_COLOR_MAP[color] || SUBJECT_COLOR_MAP.indigo
}
