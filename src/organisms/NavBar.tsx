import type { ReactNode } from 'react'
import { NavBarItem } from '../components/NavBarItem'

export type NavBarEntry = {
  id: string
  label: string
  icon: ReactNode
  disabled?: boolean
}

export type NavBarProps = {
  items: NavBarEntry[]
  activeId: string
  onChange?: (id: string) => void
  className?: string
}

export function NavBar({ items, activeId, onChange, className = '' }: NavBarProps) {
  return (
    <nav
      className={[
        'inline-flex items-center h-16 px-4 py-2 bg-input-bg-default border-t border-solid border-input-border-default w-fit',
        className,
      ].join(' ')}
    >
      {items.map((item) => (
        <NavBarItem
          key={item.id}
          label={item.label}
          icon={item.icon}
          active={item.id === activeId}
          disabled={item.disabled}
          onClick={() => onChange?.(item.id)}
        />
      ))}
    </nav>
  )
}
