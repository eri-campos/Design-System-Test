import { useState } from 'react'
import { Button } from '../components/Button'

export type TimeValue = {
  hour: number
  minute: number
  meridiem: 'AM' | 'PM'
}

export type TimePickerProps = {
  value?: TimeValue
  defaultValue?: TimeValue
  onOk?: (value: TimeValue) => void
  onCancel?: () => void
  className?: string
}

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

export function TimePicker({
  value,
  defaultValue = { hour: 9, minute: 30, meridiem: 'AM' },
  onOk,
  onCancel,
  className = '',
}: TimePickerProps) {
  const [internal, setInternal] = useState<TimeValue>(defaultValue)
  const [focus, setFocus] = useState<'hour' | 'minute'>('hour')
  const time = value ?? internal
  const update = (next: TimeValue) => {
    if (value === undefined) setInternal(next)
  }

  const tileBase =
    'h-16 w-16 inline-flex items-center justify-center rounded-lg text-[28px] leading-9 font-bold font-body cursor-pointer'
  const activeTile = 'bg-nav-active-bg text-text-on-color'
  const idleTile = 'bg-[#f2f2f5] text-input-text-value'

  const pillBase =
    'h-[30px] w-12 inline-flex items-center justify-center rounded-md text-xs leading-[15px] font-medium font-body cursor-pointer'
  const activePill = 'bg-nav-active-bg text-text-on-color'
  const idlePill = 'border border-input-border-default text-text-secondary bg-input-bg-default'

  return (
    <div
      className={[
        'inline-flex flex-col bg-input-bg-default border border-input-border-default rounded-lg shadow-dropdown w-fit',
        className,
      ].join(' ')}
    >
      <div className="flex flex-col items-center gap-5 p-6">
        <p className="text-sm leading-[18px] font-medium font-body text-text-secondary">
          Select time
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFocus('hour')}
            className={[tileBase, focus === 'hour' ? activeTile : idleTile].join(' ')}
            aria-label="Hour"
          >
            {pad(time.hour)}
          </button>
          <span className="text-[28px] leading-9 font-bold font-body text-input-text-value">
            :
          </span>
          <button
            type="button"
            onClick={() => setFocus('minute')}
            className={[tileBase, focus === 'minute' ? activeTile : idleTile].join(' ')}
            aria-label="Minute"
          >
            {pad(time.minute)}
          </button>
          <div className="flex flex-col gap-1 ml-1">
            <button
              type="button"
              onClick={() => update({ ...time, meridiem: 'AM' })}
              className={[pillBase, time.meridiem === 'AM' ? activePill : idlePill].join(' ')}
            >
              AM
            </button>
            <button
              type="button"
              onClick={() => update({ ...time, meridiem: 'PM' })}
              className={[pillBase, time.meridiem === 'PM' ? activePill : idlePill].join(' ')}
            >
              PM
            </button>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-input-border-default" />
      <div className="flex items-center justify-end gap-2 px-6 py-2">
        <Button variant="secondary" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" size="sm" onClick={() => onOk?.(time)}>
          OK
        </Button>
      </div>
    </div>
  )
}
