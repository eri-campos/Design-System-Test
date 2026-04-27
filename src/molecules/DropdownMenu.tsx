import type { ReactNode } from 'react'
import { MenuItem } from '../components/MenuItem'

export type DropdownOption = {
  id: string
  label: ReactNode
  disabled?: boolean
  checkbox?: boolean
  checked?: boolean
}

export type DropdownMenuProps = {
  options: DropdownOption[]
  selectedId?: string
  onSelect?: (id: string) => void
  onCheckedChange?: (id: string, checked: boolean) => void
  className?: string
}

export function DropdownMenu({
  options,
  selectedId,
  onSelect,
  onCheckedChange,
  className = '',
}: DropdownMenuProps) {
  return (
    <div
      role="menu"
      className={[
        'flex flex-col bg-input-bg-default border border-input-border-default rounded-lg py-1 w-[220px] shadow-dropdown',
        className,
      ].join(' ')}
    >
      {options.map((opt) => (
        <MenuItem
          key={opt.id}
          active={opt.id === selectedId}
          disabled={opt.disabled}
          checkbox={opt.checkbox}
          checked={opt.checked}
          onCheckedChange={(v) => onCheckedChange?.(opt.id, v)}
          onClick={() => !opt.disabled && onSelect?.(opt.id)}
        >
          {opt.label}
        </MenuItem>
      ))}
    </div>
  )
}
