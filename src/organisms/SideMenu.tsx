import type { ReactNode } from 'react'
import { SideMenuItem } from '../components/SideMenuItem'

export type SideMenuEntry = {
  id: string
  label: string
  icon: ReactNode
  disabled?: boolean
}

export type SideMenuProps = {
  appName?: string
  items: SideMenuEntry[]
  activeId: string
  onChange?: (id: string) => void
  width?: number | string
  className?: string
}

export function SideMenu({
  appName,
  items,
  activeId,
  onChange,
  width = 260,
  className = '',
}: SideMenuProps) {
  return (
    <aside
      style={{ width: typeof width === 'number' ? `${width}px` : width }}
      className={[
        'flex flex-col bg-input-bg-default border-r border-input-border-default h-full min-h-screen',
        className,
      ].join(' ')}
    >
      {appName && (
        <>
          <div className="flex items-center p-5">
            <span className="text-lg font-bold font-body leading-6 text-nav-active">{appName}</span>
          </div>
          <div className="h-px w-full bg-card-divider" />
        </>
      )}
      <div className="flex flex-col gap-2 p-2">
        {items.map((item) => (
          <SideMenuItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            active={item.id === activeId}
            disabled={item.disabled}
            onClick={() => onChange?.(item.id)}
            className="w-full"
          />
        ))}
      </div>
    </aside>
  )
}
