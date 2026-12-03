export function Card({
  children,
  className = '',
  padding = 'p-5 sm:p-6',
  ...props
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/90 bg-white shadow-xs ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
