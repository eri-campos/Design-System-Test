import type { ReactNode } from 'react'

export type SideMenuItemProps = {
  label: string
  icon: ReactNode
  active?: boolean
  disabled?: boolean
  onClick?: () => void
  className?: string
}

export function SideMenuItem({
  label,
  icon,
  active = false,
  disabled = false,
  onClick,
  className = '',
}: SideMenuItemProps) {
  let bg = ''
  let text = 'text-input-text-value'
  let iconColor = 'text-input-text-value'
  if (disabled) {
    text = 'text-input-text-disabled'
    iconColor = 'text-input-text-disabled'
  } else if (active) {
    bg = 'bg-nav-active-bg rounded'
    text = 'text-text-on-color'
    iconColor = 'text-text-on-color'
  } else {
    bg = 'hover:bg-nav-hover-bg rounded'
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={[
        'inline-flex items-center gap-2 px-4 py-3 w-[155px] text-left transition-colors',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        bg,
        className,
      ].join(' ')}
    >
      <span className={['w-6 h-6 inline-flex items-center justify-center shrink-0', iconColor].join(' ')}>
        {icon}
      </span>
      <span className={['flex-1 text-sm font-medium font-body leading-[18px]', text].join(' ')}>
        {label}
      </span>
    </button>
  )
}
