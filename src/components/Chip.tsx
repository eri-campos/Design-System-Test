import type { ReactNode } from 'react'

export type ChipProps = {
  label: string
  selected?: boolean
  disabled?: boolean
  avatar?: ReactNode
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  onClick?: () => void
  className?: string
}

export function Chip({
  label,
  selected = false,
  disabled = false,
  avatar,
  leadingIcon,
  trailingIcon,
  onClick,
  className = '',
}: ChipProps) {
  const base =
    'inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium font-body leading-[18px] border border-solid transition-colors select-none'

  let styles = ''
  if (disabled) {
    styles = 'bg-chip-bg-disabled border-chip-border-disabled text-chip-text-disabled cursor-not-allowed'
  } else if (selected) {
    styles = 'bg-chip-bg-selected border-chip-bg-selected text-chip-text-selected hover:bg-chip-bg-selected-hover hover:border-chip-bg-selected-hover'
  } else {
    styles = 'bg-chip-bg-default border-chip-border-default text-chip-text-default hover:bg-chip-bg-hover hover:border-chip-border-hover'
  }
  if (onClick && !disabled) styles += ' cursor-pointer'

  const Tag = onClick && !disabled ? 'button' : 'div'

  const avatarBg = selected
    ? 'bg-surface-secondary text-icon-information'
    : 'bg-icon-information text-text-on-color'

  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      onClick={disabled ? undefined : onClick}
      disabled={Tag === 'button' ? disabled : undefined}
      className={[base, styles, className].join(' ')}
    >
      {avatar && !disabled && (
        <span
          className={[
            'inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-medium leading-3 -ml-1',
            avatarBg,
          ].join(' ')}
        >
          {avatar}
        </span>
      )}
      {leadingIcon && !disabled && (
        <span className="w-5 h-5 inline-flex items-center justify-center">{leadingIcon}</span>
      )}
      <span>{label}</span>
      {trailingIcon && !disabled && (
        <span className="w-5 h-5 inline-flex items-center justify-center -mr-1">{trailingIcon}</span>
      )}
    </Tag>
  )
}
