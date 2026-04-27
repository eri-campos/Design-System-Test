import type { ReactNode } from 'react'

export type TabPill = {
  id: string
  label: ReactNode
  disabled?: boolean
}

export type TabsPillsProps = {
  items: TabPill[]
  activeId: string
  onChange?: (id: string) => void
  className?: string
}

export function TabsPills({ items, activeId, onChange, className = '' }: TabsPillsProps) {
  return (
    <div role="tablist" className={['inline-flex items-center gap-1', className].join(' ')}>
      {items.map((item) => {
        const isActive = item.id === activeId
        const styles = item.disabled
          ? 'text-input-text-disabled cursor-not-allowed'
          : isActive
            ? 'bg-button-primary-bg text-text-on-color cursor-pointer'
            : 'text-text-secondary hover:bg-tab-hover-bg hover:text-button-primary-bg cursor-pointer'
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            disabled={item.disabled}
            onClick={() => !item.disabled && onChange?.(item.id)}
            className={[
              'px-4 py-2 rounded-[20px] text-sm font-medium font-body leading-[18px] transition-colors',
              styles,
            ].join(' ')}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
