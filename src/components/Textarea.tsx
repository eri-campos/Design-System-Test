import { useId, useState, type TextareaHTMLAttributes } from 'react'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
  error?: string
  helperText?: string
  showCharacterCount?: boolean
}

export function Textarea({
  label,
  error,
  helperText,
  showCharacterCount,
  required,
  disabled,
  id,
  maxLength,
  defaultValue,
  value: valueProp,
  onChange,
  className = '',
  ...props
}: TextareaProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const hasError = Boolean(error)

  const [internal, setInternal] = useState(
    typeof defaultValue === 'string' ? defaultValue : ''
  )
  const value = valueProp ?? internal
  const length = typeof value === 'string' ? value.length : 0

  const fieldClasses = [
    'flex flex-col rounded border px-4 py-2 transition-colors w-full',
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
        <textarea
          id={inputId}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          value={valueProp !== undefined ? valueProp : internal}
          onChange={(e) => {
            if (valueProp === undefined) setInternal(e.target.value)
            onChange?.(e)
          }}
          rows={4}
          className="w-full resize-y border-0 bg-transparent outline-none text-sm leading-[18px] font-body font-medium text-input-text-value placeholder:text-input-text-placeholder disabled:text-input-text-disabled disabled:placeholder:text-input-text-placeholder disabled:cursor-not-allowed min-h-[72px]"
          {...props}
        />
      </div>
      {(error || helperText || showCharacterCount) && (
        <div className="flex items-center justify-between gap-2 text-xs font-body font-medium leading-[15px]">
          <span className={hasError ? 'text-input-text-error' : 'text-input-icon-default'}>
            {error ?? helperText ?? ''}
          </span>
          {showCharacterCount && (
            <span className="text-input-icon-default">
              {length}
              {maxLength ? `/${maxLength}` : ''}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
