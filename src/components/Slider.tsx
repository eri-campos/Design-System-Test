import { useId, useState, type ChangeEvent } from 'react'

type BaseProps = {
  label?: string
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  showValue?: boolean
  ticks?: number[]
  className?: string
}

export type SingleSliderProps = BaseProps & {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  range?: false
}

export type RangeSliderProps = BaseProps & {
  value?: [number, number]
  defaultValue?: [number, number]
  onChange?: (value: [number, number]) => void
  range: true
}

export type SliderProps = SingleSliderProps | RangeSliderProps

export function Slider(props: SliderProps) {
  const {
    label,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    showValue = true,
    ticks,
    className = '',
  } = props

  const id = useId()

  if (props.range) {
    return <RangeSlider {...props} min={min} max={max} step={step} disabled={disabled} showValue={showValue} id={id} className={className} />
  }

  const [internal, setInternal] = useState<number>(
    (props as SingleSliderProps).defaultValue ?? (props as SingleSliderProps).value ?? min,
  )
  const value = (props as SingleSliderProps).value ?? internal
  const pct = ((value - min) / (max - min)) * 100

  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value)
    if ((props as SingleSliderProps).value === undefined) setInternal(v)
    ;(props as SingleSliderProps).onChange?.(v)
  }

  return (
    <div className={['flex flex-col gap-2 w-[280px]', className].join(' ')}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs leading-[15px] font-body font-medium">
          {label && <span className={disabled ? 'text-input-text-disabled' : 'text-input-text-label'}>{label}</span>}
          {showValue && <span className={disabled ? 'text-input-text-disabled' : 'text-input-icon-default'}>{value}</span>}
        </div>
      )}
      <div className="relative h-5">
        <span className={['absolute left-0 right-0 top-2 h-1 rounded-[2px]', disabled ? 'bg-input-bg-disabled' : 'bg-input-border-default'].join(' ')} />
        <span
          className={['absolute left-0 top-2 h-1 rounded-[2px]', disabled ? 'bg-input-border-disabled' : 'bg-input-border-focus'].join(' ')}
          style={{ width: `${pct}%` }}
        />
        {ticks && (
          <div className="absolute left-0 right-0 top-2 h-1 flex items-center justify-between px-0">
            {ticks.map((t) => (
              <span key={t} className="w-1 h-1 rounded-full bg-icon-default" />
            ))}
          </div>
        )}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={handle}
          className="slider-input absolute inset-0 w-full appearance-none bg-transparent"
          aria-label={label}
        />
      </div>
      {ticks && (
        <div className="flex justify-between text-[10px] leading-3 font-medium font-body text-icon-default">
          {ticks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
    </div>
  )
}

function RangeSlider({
  label,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  showValue,
  value,
  defaultValue,
  onChange,
  className,
  id,
}: RangeSliderProps & { id: string }) {
  const [internal, setInternal] = useState<[number, number]>(
    defaultValue ?? value ?? [min + (max - min) * 0.25, min + (max - min) * 0.75],
  )
  const v = value ?? internal
  const lo = Math.min(v[0], v[1])
  const hi = Math.max(v[0], v[1])
  const loPct = ((lo - min) / (max - min)) * 100
  const hiPct = ((hi - min) / (max - min)) * 100

  const update = (next: [number, number]) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  return (
    <div className={['flex flex-col gap-2 w-[280px]', className].join(' ')}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs leading-[15px] font-body font-medium">
          {label && <span className={disabled ? 'text-input-text-disabled' : 'text-input-text-label'}>{label}</span>}
          {showValue && <span className={disabled ? 'text-input-text-disabled' : 'text-input-icon-default'}>{lo} – {hi}</span>}
        </div>
      )}
      <div className="relative h-5">
        <span className="absolute left-0 right-0 top-2 h-1 rounded-[2px] bg-input-border-default" />
        <span
          className="absolute top-2 h-1 rounded-[2px] bg-input-border-focus"
          style={{ left: `${loPct}%`, width: `${hiPct - loPct}%` }}
        />
        <input
          id={`${id}-lo`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          disabled={disabled}
          onChange={(e) => update([Number(e.target.value), hi])}
          className="slider-input absolute inset-0 w-full appearance-none bg-transparent"
          aria-label={label ? `${label} minimum` : 'minimum'}
        />
        <input
          id={`${id}-hi`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          disabled={disabled}
          onChange={(e) => update([lo, Number(e.target.value)])}
          className="slider-input absolute inset-0 w-full appearance-none bg-transparent"
          aria-label={label ? `${label} maximum` : 'maximum'}
        />
      </div>
    </div>
  )
}
