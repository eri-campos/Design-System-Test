import { useId, type InputHTMLAttributes } from 'react'

export type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label?: string
}

export function Toggle({ label, disabled, id, className = '', ...props }: ToggleProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <label
      htmlFor={inputId}
      className={[
        'inline-flex items-center gap-2.5 select-none',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      ].join(' ')}
    >
      <input
        id={inputId}
        type="checkbox"
        disabled={disabled}
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden
        className={[
          'relative inline-block w-11 h-6 rounded-full transition-colors shrink-0',
          'bg-input-border-default peer-hover:bg-input-border-hover',
          'peer-checked:bg-button-primary-bg peer-checked:peer-hover:bg-button-primary-bg-pressed',
          'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-input-ring-focus',
          'peer-disabled:opacity-50',
          "before:content-[''] before:absolute before:left-0.5 before:top-0.5 before:w-5 before:h-5 before:rounded-full before:bg-white before:shadow before:transition-transform",
          'peer-checked:before:translate-x-5',
        ].join(' ')}
      />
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
