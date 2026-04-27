import type { ReactNode } from 'react'
import { CheckIcon } from './icons'
import { Checkbox } from './Checkbox'

export type MenuItemProps = {
  children: ReactNode
  active?: boolean
  disabled?: boolean
  checkbox?: boolean
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  onClick?: () => void
  className?: string
}

export function MenuItem({
  children,
  active = false,
  disabled = false,
  checkbox = false,
  checked = false,
  onCheckedChange,
  onClick,
  className = '',
}: MenuItemProps) {
  const styles = disabled
    ? 'text-input-text-disabled cursor-not-allowed'
    : active
      ? 'bg-nav-active-bg text-text-on-color cursor-pointer'
      : 'text-input-text-value hover:bg-nav-hover-bg cursor-pointer'

  return (
    <button
      type="button"
      role="menuitem"
      aria-current={active ? 'true' : undefined}
      disabled={disabled}
      onClick={onClick}
      className={[
        'flex items-center gap-2 h-[38px] w-[220px] px-3 py-2.5 text-left text-sm font-medium font-body leading-[18px]',
        styles,
        className,
      ].join(' ')}
    >
      {checkbox && !disabled && (
        <span onClick={(e) => e.stopPropagation()} className="shrink-0">
          <Checkbox
            checked={checked}
            onChange={(e) => onCheckedChange?.(e.target.checked)}
          />
        </span>
      )}
      <span className="flex-1 min-w-0">{children}</span>
      {active && (
        <span className="w-5 h-5 inline-flex items-center justify-center shrink-0">
          <CheckIcon width={14} height={14} strokeWidth={2} />
        </span>
      )}
    </button>
  )
}
