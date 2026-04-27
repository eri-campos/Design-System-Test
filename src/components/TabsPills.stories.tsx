import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { TabsPills } from './TabsPills'

const meta: Meta<typeof TabsPills> = {
  title: 'Atoms/TabsPills',
  component: TabsPills,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof TabsPills>

const items = [
  { id: 'a', label: 'Active' },
  { id: 'b', label: 'Hover' },
  { id: 'c', label: 'Default' },
  { id: 'd', label: 'Disabled', disabled: true },
]

export const Default: Story = {
  render: () => {
    const [active, setActive] = useState('a')
    return <TabsPills items={items} activeId={active} onChange={setActive} />
  },
}

const pillBase =
  'px-4 py-2 rounded-[20px] text-sm font-medium font-body leading-[18px]'

export const AllStates: Story = {
  render: () => (
    <div className="inline-flex items-center gap-1">
      <span className={`${pillBase} bg-button-primary-bg text-text-on-color`}>Active</span>
      <span className={`${pillBase} bg-tab-hover-bg text-button-primary-bg`}>Hover</span>
      <span className={`${pillBase} text-text-secondary`}>Default</span>
      <span className={`${pillBase} text-input-text-disabled`}>Disabled</span>
    </div>
  ),
}
