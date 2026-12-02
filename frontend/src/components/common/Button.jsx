import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 hover:-translate-y-0.5 focus-visible:ring-indigo-500',
  secondary:
    'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 focus-visible:ring-indigo-500',
  outline:
    'border border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-slate-50 hover:text-indigo-700 focus-visible:ring-indigo-500',
  ghost:
    'text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400',
  white:
    'bg-white text-indigo-700 shadow-sm hover:bg-indigo-50 hover:-translate-y-0.5 focus-visible:ring-white',
  'white-outline':
    'border border-white/30 bg-white/10 text-white hover:bg-white/20 focus-visible:ring-white',
}

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs font-semibold rounded-lg gap-1.5',
  md: 'px-4.5 py-2.5 text-sm font-semibold rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base font-semibold rounded-xl gap-2',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer'
  const composedClasses = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`

  if (to) {
    return (
      <Link to={to} className={composedClasses} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={composedClasses} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={composedClasses} {...props}>
      {children}
    </button>
  )
}
