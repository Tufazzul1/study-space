import { BookOpenCheck } from 'lucide-react'

export function BrandLogo({ variant = 'light', size = 'md' }) {
  const isDarkSurface = variant === 'dark'
  const iconBoxSize = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl'
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  const textSize = size === 'sm' ? 'text-base' : 'text-lg'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`flex items-center justify-center bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25 ${iconBoxSize}`}
      >
        <BookOpenCheck className={iconSize} />
      </span>
      <span
        className={`font-bold tracking-tight ${textSize} ${
          isDarkSurface ? 'text-white' : 'text-slate-900'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Study <span className={isDarkSurface ? 'text-indigo-400' : 'text-indigo-600'}>Space</span>
      </span>
    </span>
  )
}
