import type { ReactNode } from 'react'

export type NavBarItemProps = {
  label: string
  icon: ReactNode
  active?: boolean
  disabled?: boolean
  onClick?: () => void
  className?: string
}

export function NavBarItem({
  label,
  icon,
  active = false,
  disabled = false,
  onClick,
  className = '',
}: NavBarItemProps) {
  const textStyle = disabled
    ? 'text-input-text-disabled'
    : active
      ? 'text-nav-active'
      : 'text-text-secondary'
  const iconStyle = disabled
    ? 'text-input-text-disabled'
    : active
      ? 'text-nav-active'
      : 'text-text-secondary'

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={[
        'inline-flex flex-col items-center justify-center gap-1 py-2 w-20 bg-input-bg-default',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      ].join(' ')}
    >
      <span className={['w-6 h-6 inline-flex items-center justify-center', iconStyle].join(' ')}>
        {icon}
      </span>
      <span className={['text-xs font-medium font-body leading-[15px]', textStyle].join(' ')}>
        {label}
      </span>
    </button>
  )
}
