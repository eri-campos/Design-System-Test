import type { ReactNode } from 'react'
import { SearchIcon, AlertIcon } from '../components/icons'

function MenuIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

export type TopBarProps = {
  title: string
  onMenu?: () => void
  onSearch?: () => void
  onNotifications?: () => void
  avatar?: ReactNode
  showSearch?: boolean
  showAlerts?: boolean
  className?: string
}

export function TopBar({
  title,
  onMenu,
  onSearch,
  onNotifications,
  avatar,
  showSearch = true,
  showAlerts = true,
  className = '',
}: TopBarProps) {
  return (
    <div
      className={[
        'flex items-center justify-between h-14 px-4 bg-input-bg-default border-b border-input-border-default w-[375px]',
        className,
      ].join(' ')}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Menu"
          onClick={onMenu}
          className="w-6 h-6 inline-flex items-center justify-center text-input-text-value cursor-pointer"
        >
          <MenuIcon />
        </button>
        <span className="text-base leading-[25px] font-bold font-body text-input-text-value">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-4">
        {showSearch && (
          <button
            type="button"
            aria-label="Search"
            onClick={onSearch}
            className="w-6 h-6 inline-flex items-center justify-center text-input-text-value cursor-pointer"
          >
            <SearchIcon width={20} height={20} />
          </button>
        )}
        {showAlerts && (
          <button
            type="button"
            aria-label="Notifications"
            onClick={onNotifications}
            className="w-6 h-6 inline-flex items-center justify-center text-input-text-value cursor-pointer"
          >
            <AlertIcon width={20} height={20} />
          </button>
        )}
        {avatar && (
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-input-border-focus text-text-on-color text-xs font-bold leading-[15px]">
            {avatar}
          </span>
        )}
      </div>
    </div>
  )
}
