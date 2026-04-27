import { useId, type InputHTMLAttributes } from 'react'

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label?: string
}

export function Radio({ label, disabled, id, className = '', ...props }: RadioProps) {
  const autoId = useId()
  const inputId = id ?? autoId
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
          id={inputId}
          type="radio"
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden
          className={[
            'block w-5 h-5 rounded-full border-[1.5px] transition-colors',
            'bg-white border-input-border-default',
            'peer-hover:border-input-border-hover',
            'peer-checked:border-button-primary-bg',
            'peer-checked:peer-hover:border-button-primary-bg-pressed',
            'peer-disabled:opacity-50',
          ].join(' ')}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute w-2.5 h-2.5 rounded-full bg-button-primary-bg peer-checked:peer-hover:bg-button-primary-bg-pressed opacity-0 peer-checked:opacity-100 peer-disabled:opacity-50 transition-colors"
        />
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
