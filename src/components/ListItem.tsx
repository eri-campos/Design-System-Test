import type { ReactNode } from 'react'
import { ChevronRightIcon } from './icons'

export type ListItemProps = {
  children: ReactNode
  divider?: boolean
  showIcon?: boolean
  trailing?: ReactNode
  onClick?: () => void
  className?: string
}

export function ListItem({
  children,
  divider = false,
  showIcon = true,
  trailing,
  onClick,
  className = '',
}: ListItemProps) {
  const content = (
    <>
      <span className="flex-1 text-sm font-medium font-body leading-[18px] text-input-text-value min-w-0">
        {children}
      </span>
      {trailing ?? (showIcon && (
        <span className="w-5 h-5 inline-flex items-center justify-center text-input-icon-default shrink-0">
          <ChevronRightIcon width={14} height={14} strokeWidth={2} />
        </span>
      ))}
    </>
  )

  const baseClasses = [
    'flex items-center gap-2 px-6 py-2 w-[320px] text-left',
    divider ? 'border-b border-input-border-default' : '',
    onClick ? 'cursor-pointer hover:bg-nav-hover-bg' : '',
    className,
  ].join(' ')

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClasses}>
        {content}
      </button>
    )
  }
  return <div className={baseClasses}>{content}</div>
}
