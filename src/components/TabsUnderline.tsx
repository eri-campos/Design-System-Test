import type { ReactNode } from 'react'

export type TabItem = {
  id: string
  label: ReactNode
  disabled?: boolean
}

export type TabsUnderlineProps = {
  items: TabItem[]
  activeId: string
  onChange?: (id: string) => void
  className?: string
}

export function TabsUnderline({ items, activeId, onChange, className = '' }: TabsUnderlineProps) {
  return (
    <div
      role="tablist"
      className={['inline-flex border-b border-input-border-default', className].join(' ')}
    >
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            disabled={item.disabled}
            onClick={() => !item.disabled && onChange?.(item.id)}
            className={[
              'relative px-4 py-2.5 text-sm font-medium font-body leading-[18px] transition-colors',
              item.disabled
                ? 'text-input-text-disabled cursor-not-allowed'
                : 'text-button-primary-bg cursor-pointer',
            ].join(' ')}
          >
            {item.label}
            {isActive && !item.disabled && (
              <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-nav-active" />
            )}
          </button>
        )
      })}
    </div>
  )
}
