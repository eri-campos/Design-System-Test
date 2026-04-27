import { useEffect, useId, useRef, type InputHTMLAttributes } from 'react'
import { CheckIcon, DashIcon } from './icons'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label?: string
  indeterminate?: boolean
}

export function Checkbox({
  label,
  indeterminate,
  disabled,
  id,
  className = '',
  ...props
}: CheckboxProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = Boolean(indeterminate)
  }, [indeterminate])

  return (
    <label
      htmlFor={inputId}
      className={[
        'inline-flex items-center gap-2 select-none',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      ].join(' ')}
    >
      <span className="relative inline-flex items-center justify-center shrink-0">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden
          className={[
            'block w-5 h-5 rounded border-[1.5px] transition-colors',
            'bg-white border-input-border-default',
            'peer-hover:border-input-border-hover',
            'peer-checked:bg-button-primary-bg peer-checked:border-button-primary-bg',
            'peer-checked:peer-hover:bg-button-primary-bg-pressed peer-checked:peer-hover:border-button-primary-bg-pressed',
            'peer-indeterminate:bg-button-primary-bg peer-indeterminate:border-button-primary-bg',
            'peer-indeterminate:peer-hover:bg-button-primary-bg-pressed peer-indeterminate:peer-hover:border-button-primary-bg-pressed',
            'peer-disabled:opacity-50',
          ].join(' ')}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0"
        >
          <CheckIcon />
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute w-3 h-3 text-white opacity-0 peer-indeterminate:opacity-100"
        >
          <DashIcon />
        </span>
      </span>
      {label && (
        <span
          className={[
            'text-sm leading-[18px] font-body font-medium',
            disabled ? 'text-text-disabled' : 'text-text-primary',
          ].join(' ')}
        >
          {label}
        </span>
      )}
    </label>
  )
}
