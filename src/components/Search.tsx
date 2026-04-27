import { useId, useState, type InputHTMLAttributes } from 'react'
import { SearchIcon, XIcon } from './icons'

export type SearchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  onClear?: () => void
}

export function Search({
  disabled,
  id,
  value: valueProp,
  defaultValue,
  onChange,
  onClear,
  placeholder = 'Search...',
  className = '',
  ...props
}: SearchProps) {
  const autoId = useId()
  const inputId = id ?? autoId

  const [internal, setInternal] = useState(
    typeof defaultValue === 'string' ? defaultValue : ''
  )
  const value = valueProp ?? internal
  const hasValue = typeof value === 'string' && value.length > 0

  const fieldClasses = [
    'flex items-center gap-2 px-4 py-2 rounded border h-10 transition-colors',
    disabled
      ? 'bg-input-bg-disabled border-input-border-disabled cursor-not-allowed opacity-70'
      : 'bg-input-bg-default border-input-border-default hover:border-input-border-hover focus-within:border-input-border-focus',
    className,
  ].join(' ')

  return (
    <div className={fieldClasses} style={{ width: 320 }}>
      <span
        className={[
          'w-5 h-5 shrink-0',
          disabled ? 'text-input-text-disabled' : 'text-input-icon-default',
        ].join(' ')}
        aria-hidden
      >
        <SearchIcon />
      </span>
      <input
        id={inputId}
        type="search"
        disabled={disabled}
        placeholder={placeholder}
        value={valueProp !== undefined ? valueProp : internal}
        onChange={(e) => {
          if (valueProp === undefined) setInternal(e.target.value)
          onChange?.(e)
        }}
        className="flex-1 min-w-0 bg-transparent outline-none text-sm leading-[18px] font-body font-medium text-input-text-value placeholder:text-input-text-placeholder disabled:text-input-text-disabled disabled:placeholder:text-input-text-placeholder disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {hasValue && !disabled && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            if (valueProp === undefined) setInternal('')
            onClear?.()
          }}
          className="w-5 h-5 shrink-0 text-input-icon-default hover:text-text-primary"
        >
          <XIcon />
        </button>
      )}
    </div>
  )
}
