import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string
  error?: string
  helperText?: string
  iconLeft?: ReactNode
  iconRight?: ReactNode
}

export function TextInput({
  label,
  error,
  helperText,
  iconLeft,
  iconRight,
  required,
  disabled,
  id,
  className = '',
  ...props
}: TextInputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const hasError = Boolean(error)

  const fieldClasses = [
    'flex items-center gap-2 px-4 py-2 rounded border h-10 transition-colors',
    disabled
      ? 'bg-input-bg-disabled border-input-border-disabled cursor-not-allowed opacity-70'
      : hasError
        ? 'bg-input-bg-error border-input-border-error focus-within:border-input-border-error'
        : 'bg-input-bg-default border-input-border-default hover:border-input-border-hover focus-within:border-input-border-focus',
  ].join(' ')

  return (
    <div className={['flex flex-col gap-2', className].join(' ')} style={{ width: 320 }}>
      {label && (
        <label
          htmlFor={inputId}
          className={[
            'text-xs font-body font-medium leading-[15px]',
            disabled ? 'text-input-text-disabled' : 'text-input-text-label',
          ].join(' ')}
        >
          {label}
          {required && <span className="text-input-border-error ml-0.5">*</span>}
        </label>
      )}
      <div className={fieldClasses}>
        {iconLeft && (
          <span
            className={[
              'w-5 h-5 shrink-0',
              disabled ? 'text-input-text-disabled' : 'text-input-icon-default',
            ].join(' ')}
            aria-hidden
          >
            {iconLeft}
          </span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          required={required}
          className="flex-1 min-w-0 bg-transparent outline-none text-sm leading-[18px] font-body font-medium text-input-text-value placeholder:text-input-text-placeholder disabled:text-input-text-disabled disabled:placeholder:text-input-text-placeholder disabled:cursor-not-allowed"
          {...props}
        />
        {iconRight && (
          <span
            className={[
              'w-5 h-5 shrink-0',
              disabled ? 'text-input-text-disabled' : 'text-input-icon-default',
            ].join(' ')}
            aria-hidden
          >
            {iconRight}
          </span>
        )}
      </div>
      {error ? (
        <p className="text-xs font-body font-medium leading-[15px] text-input-text-error">{error}</p>
      ) : helperText ? (
        <p className="text-xs font-body font-medium leading-[15px] text-input-icon-default">{helperText}</p>
      ) : null}
    </div>
  )
}
