import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { TabsUnderline } from './TabsUnderline'

const meta: Meta<typeof TabsUnderline> = {
  title: 'Atoms/TabsUnderline',
  component: TabsUnderline,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof TabsUnderline>

const items = [
  { id: 'a', label: 'Active' },
  { id: 'b', label: 'Hover' },
  { id: 'c', label: 'Default' },
  { id: 'd', label: 'Disabled', disabled: true },
]

export const Default: Story = {
  render: () => {
    const [active, setActive] = useState('a')
    return <TabsUnderline items={items} activeId={active} onChange={setActive} />
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="inline-flex border-b border-input-border-default">
      <span className="relative px-4 py-2.5 text-sm font-medium font-body leading-[18px] text-button-primary-bg">
        Active
        <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-nav-active" />
      </span>
      <span className="px-4 py-2.5 text-sm font-medium font-body leading-[18px] text-button-primary-bg">Hover</span>
      <span className="px-4 py-2.5 text-sm font-medium font-body leading-[18px] text-button-primary-bg">Default</span>
      <span className="px-4 py-2.5 text-sm font-medium font-body leading-[18px] text-input-text-disabled">Disabled</span>
    </div>
  ),
}
