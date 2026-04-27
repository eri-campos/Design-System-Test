import { TabsUnderline, type TabItem } from '../components/TabsUnderline'
import { TabsPills } from '../components/TabsPills'

export type TabBarProps = {
  type?: 'underline' | 'pill'
  items: TabItem[]
  activeId: string
  onChange?: (id: string) => void
  className?: string
}

export function TabBar({ type = 'underline', items, activeId, onChange, className = '' }: TabBarProps) {
  if (type === 'pill') {
    return (
      <div className={['bg-input-bg-default p-1 inline-flex', className].join(' ')}>
        <TabsPills items={items} activeId={activeId} onChange={onChange} />
      </div>
    )
  }
  return (
    <div className={['bg-input-bg-default', className].join(' ')}>
      <TabsUnderline items={items} activeId={activeId} onChange={onChange} />
    </div>
  )
}
