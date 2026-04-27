import type { ReactNode } from 'react'
import { ListItem } from '../components/ListItem'

export type ListItemData = {
  id: string
  label: ReactNode
}

export type ListProps = {
  items: ListItemData[]
  variant?: 'default' | 'dividers'
  showIcon?: boolean
  onItemClick?: (id: string) => void
  className?: string
}

export function List({
  items,
  variant = 'default',
  showIcon = true,
  onItemClick,
  className = '',
}: ListProps) {
  return (
    <div
      className={[
        'flex flex-col bg-input-bg-default border border-input-border-default rounded-lg w-[320px] overflow-hidden',
        className,
      ].join(' ')}
    >
      {items.map((item, i) => (
        <ListItem
          key={item.id}
          divider={variant === 'dividers' && i < items.length - 1}
          showIcon={showIcon}
          onClick={onItemClick ? () => onItemClick(item.id) : undefined}
        >
          {item.label}
        </ListItem>
      ))}
    </div>
  )
}
