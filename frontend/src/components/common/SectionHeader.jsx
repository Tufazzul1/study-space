import { Badge } from './Badge'

export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignmentClasses} ${className}`}>
      {eyebrow && (
        <Badge tone="indigo" icon={eyebrowIcon}>
          {eyebrow}
        </Badge>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
