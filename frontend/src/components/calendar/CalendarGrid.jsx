import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { EVENT_TYPE_CONFIG, toLocalISODate } from './calendarData'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function CalendarGrid({
  viewYear,
  viewMonth,
  todayISO,
  selectedDate,
  itemsByDate,
  onPrevMonth,
  onNextMonth,
  onGoToToday,
  onSelectDate,
}) {
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    'en-US',
    {
      month: 'long',
      year: 'numeric',
    },
  )

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1)
  const startWeekday = firstDayOfMonth.getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7

  const calendarCells = Array.from({ length: totalCells }, (_, index) => {
    const cellDate = new Date(viewYear, viewMonth, 1 - startWeekday + index)
    const isoDate = toLocalISODate(cellDate)
    const isCurrentMonth =
      cellDate.getMonth() === viewMonth && cellDate.getFullYear() === viewYear

    return {
      isoDate,
      dayNumber: cellDate.getDate(),
      dateObj: cellDate,
      isCurrentMonth,
      isToday: isoDate === todayISO,
      isSelected: isoDate === selectedDate,
      items: itemsByDate.get(isoDate) || [],
    }
  })

  return (
    <Card padding="p-4 sm:p-6">
      {/* Month Navigation Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            {monthLabel}
          </h3>
          <p className="text-xs text-slate-500">
            Select a date to view scheduled tasks, exams, and deadlines.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onGoToToday}
          >
            Today
          </Button>

          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={onPrevMonth}
              aria-label="Previous month"
              className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNextMonth}
              aria-label="Next month"
              className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Weekday Column Headers */}
      <div className="grid grid-cols-7 gap-1.5 pb-2 text-center sm:gap-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-1 text-[11px] font-semibold tracking-wider text-slate-500 uppercase sm:text-xs"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Monthly Day Grid */}
      <div
        role="grid"
        aria-label={monthLabel}
        className="grid grid-cols-7 gap-1.5 sm:gap-2"
      >
        {calendarCells.map((cell) => {
          const visibleItems = cell.items.slice(0, 2)
          const extraCount = Math.max(0, cell.items.length - visibleItems.length)

          return (
            <button
              key={cell.isoDate}
              type="button"
              onClick={() => onSelectDate(cell.isoDate, cell.dateObj)}
              aria-label={`${cell.dateObj.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}${cell.isToday ? ', Today' : ''}${
                cell.items.length > 0
                  ? `, ${cell.items.length} scheduled items`
                  : ''
              }`}
              aria-pressed={cell.isSelected}
              aria-current={cell.isToday ? 'date' : undefined}
              className={`group relative flex min-h-[58px] min-w-0 flex-col items-start justify-between rounded-xl border p-1.5 text-left transition-all cursor-pointer sm:min-h-[96px] sm:p-2 ${
                cell.isSelected
                  ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                  : cell.isToday
                    ? 'border-indigo-200 bg-indigo-50/35 hover:border-indigo-300'
                    : cell.isCurrentMonth
                      ? 'border-slate-200/80 bg-white hover:border-indigo-200 hover:bg-slate-50/80'
                      : 'border-slate-100 bg-slate-50/50 text-slate-400 hover:border-slate-200 hover:bg-slate-50'
              }`}
            >
              {/* Day Number + Today Badge */}
              <div className="flex w-full items-center justify-between gap-1">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors sm:h-7 sm:w-7 ${
                    cell.isToday
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : cell.isSelected
                        ? 'bg-indigo-100 text-indigo-700'
                        : cell.isCurrentMonth
                          ? 'text-slate-800 group-hover:text-indigo-700'
                          : 'text-slate-400'
                  }`}
                >
                  {cell.dayNumber}
                </span>

                {cell.isToday && (
                  <span className="hidden rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 md:inline-block">
                    Today
                  </span>
                )}
              </div>

              {/* Mobile compact dots */}
              {cell.items.length > 0 && (
                <div className="mt-1 flex flex-wrap items-center gap-1 sm:hidden">
                  {cell.items.slice(0, 3).map((item) => {
                    const typeCfg =
                      EVENT_TYPE_CONFIG[item.category] ||
                      EVENT_TYPE_CONFIG.task
                    return (
                      <span
                        key={item.id}
                        className={`h-1.5 w-1.5 rounded-full ${typeCfg.dot}`}
                      />
                    )
                  })}
                  {cell.items.length > 3 && (
                    <span className="text-[9px] font-bold text-slate-500">
                      +
                    </span>
                  )}
                </div>
              )}

              {/* Tablet/Desktop event pills */}
              {cell.items.length > 0 && (
                <div className="mt-1.5 hidden w-full space-y-1 sm:block">
                  {visibleItems.map((item) => {
                    const typeCfg =
                      EVENT_TYPE_CONFIG[item.category] ||
                      EVENT_TYPE_CONFIG.task
                    const isCompletedTask =
                      item.category === 'task' && item.status === 'completed'

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center gap-1 truncate rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${typeCfg.pill} ${
                          isCompletedTask ? 'opacity-60 line-through' : ''
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${typeCfg.dot}`}
                        />
                        <span className="truncate">{item.title}</span>
                      </div>
                    )
                  })}

                  {extraCount > 0 && (
                    <p className="px-1 text-[10px] font-semibold text-slate-500">
                      +{extraCount} more
                    </p>
                  )}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </Card>
  )
}
