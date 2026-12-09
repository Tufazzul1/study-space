const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-xs',
  lg: 'h-11 w-11 text-sm',
  xl: 'h-20 w-20 text-2xl',
}

export function Avatar({ initials = 'ST', name = 'Student', size = 'md', className = '' }) {
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-bold text-white shadow-xs ${
        SIZE_CLASSES[size] || SIZE_CLASSES.md
      } ${className}`}
    >
      {initials}
    </span>
  )
}
