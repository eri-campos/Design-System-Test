import { useState } from 'react'

export type DatePickerProps = {
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date) => void
  month?: Date
  onMonthChange?: (date: Date) => void
  className?: string
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points={dir === 'left' ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
    </svg>
  )
}

export function DatePicker({
  value,
  defaultValue,
  onChange,
  month,
  onMonthChange,
  className = '',
}: DatePickerProps) {
  const today = new Date()
  const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue)
  const [internalMonth, setInternalMonth] = useState<Date>(
    month ?? value ?? defaultValue ?? today,
  )
  const selected = value ?? internalValue
  const visibleMonth = month ?? internalMonth

  const year = visibleMonth.getFullYear()
  const monthIdx = visibleMonth.getMonth()
  const firstDay = new Date(year, monthIdx, 1).getDay()
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate()

  const cells: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)

  const setMonth = (next: Date) => {
    if (month === undefined) setInternalMonth(next)
    onMonthChange?.(next)
  }

  const selectDay = (day: number) => {
    const d = new Date(year, monthIdx, day)
    if (value === undefined) setInternalValue(d)
    onChange?.(d)
  }

  return (
    <div
      className={[
        'flex flex-col gap-4 p-4 bg-input-bg-default border border-input-border-default rounded-lg w-[320px] shadow-dropdown',
        className,
      ].join(' ')}
    >
      <div className="flex items-center justify-between">
        <span className="text-base leading-[25px] font-bold font-body text-input-text-value">
          {MONTHS[monthIdx]} {year}
        </span>
        <div className="flex items-center gap-2 text-input-icon-default">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setMonth(new Date(year, monthIdx - 1, 1))}
            className="w-5 h-5 inline-flex items-center justify-center cursor-pointer"
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setMonth(new Date(year, monthIdx + 1, 1))}
            className="w-5 h-5 inline-flex items-center justify-center cursor-pointer"
          >
            <Chevron dir="right" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-0.5 text-xs leading-[15px] font-medium font-body text-text-secondary text-center">
        {WEEKDAYS.map((d) => (
          <span key={d} className="h-9 inline-flex items-center justify-center">
            {d}
          </span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={i} className="h-9" />
          const isSelected =
            selected &&
            selected.getFullYear() === year &&
            selected.getMonth() === monthIdx &&
            selected.getDate() === day
          return (
            <button
              key={i}
              type="button"
              onClick={() => selectDay(day)}
              className={[
                'h-9 inline-flex items-center justify-center rounded-full text-sm leading-[18px] font-body cursor-pointer',
                isSelected
                  ? 'bg-nav-active-bg text-text-on-color font-bold'
                  : 'text-input-text-value font-medium hover:bg-nav-hover-bg',
              ].join(' ')}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}
