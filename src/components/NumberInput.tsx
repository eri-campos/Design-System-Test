import { useId, useState } from 'react'
import { PlusIcon, DashIcon } from './icons'

export type NumberInputProps = {
  label?: string
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  required?: boolean
  disabled?: boolean
  error?: string
  onChange?: (value: number) => void
  className?: string
  id?: string
}

export function NumberInput({
  label,
  value,
  defaultValue = 0,
  min,
  max,
  step = 1,
  required,
  disabled,
  error,
  onChange,
  className = '',
  id,
}: NumberInputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const [internal, setInternal] = useState<number>(value ?? defaultValue)
  const current = value ?? internal

  const update = (next: number) => {
    if (min !== undefined && next < min) return
    if (max !== undefined && next > max) return
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  const frame = error
    ? 'bg-input-bg-error border-input-border-error'
    : disabled
      ? 'bg-input-bg-disabled border-input-border-disabled'
      : 'bg-input-bg-default border-input-border-default focus-within:border-input-border-focus'

  const btnBase = 'w-8 h-8 inline-flex items-center justify-center border'
  const btnStyle = disabled
    ? 'bg-input-bg-disabled border-input-border-disabled text-input-text-disabled cursor-not-allowed'
    : 'bg-input-bg-default border-input-border-default text-input-icon-default hover:bg-chip-bg-hover cursor-pointer'

  const textColor = disabled
    ? 'text-input-text-disabled'
    : error
      ? 'text-input-text-error'
      : 'text-input-text-value'

  return (
    <div className={['flex flex-col gap-2', className].join(' ')}>
      {label && (
        <label htmlFor={inputId} className="text-xs leading-[15px] font-body font-medium flex gap-0.5">
          <span className={disabled ? 'text-input-text-disabled' : 'text-input-text-label'}>{label}</span>
          {required && <span className="text-input-border-error">*</span>}
        </label>
      )}
      <div className={['inline-flex items-center rounded border overflow-hidden transition-colors w-fit', frame].join(' ')}>
        <button
          type="button"
          onClick={() => update(current - step)}
          disabled={disabled || (min !== undefined && current <= min)}
          aria-label="Decrease"
          className={[btnBase, btnStyle, 'disabled:opacity-50 disabled:cursor-not-allowed'].join(' ')}
        >
          <DashIcon width={16} height={16} />
        </button>
        <input
          id={inputId}
          type="number"
          value={current}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          required={required}
          onChange={(e) => update(Number(e.target.value))}
          className={[
            'w-14 text-center text-sm leading-[18px] font-body font-medium bg-transparent outline-none appearance-none px-3 py-1.5',
            '[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]',
            textColor,
          ].join(' ')}
        />
        <button
          type="button"
          onClick={() => update(current + step)}
          disabled={disabled || (max !== undefined && current >= max)}
          aria-label="Increase"
          className={[btnBase, btnStyle, 'disabled:opacity-50 disabled:cursor-not-allowed'].join(' ')}
        >
          <PlusIcon width={16} height={16} />
        </button>
      </div>
      {error && (
        <p className="text-xs leading-[15px] font-body font-medium text-input-text-error">{error}</p>
      )}
    </div>
  )
}
