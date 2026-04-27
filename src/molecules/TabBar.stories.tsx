import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { TabBar } from './TabBar'

const items = [
  { id: 'a', label: 'Active' },
  { id: 'b', label: 'Hover' },
  { id: 'c', label: 'Default' },
  { id: 'd', label: 'Disabled', disabled: true },
]

const meta: Meta<typeof TabBar> = {
  title: 'Molecules/TabBar',
  component: TabBar,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof TabBar>

export const Underline: Story = {
  render: () => {
    const [active, setActive] = useState('a')
    return <TabBar type="underline" items={items} activeId={active} onChange={setActive} />
  },
}

export const Pill: Story = {
  render: () => {
    const [active, setActive] = useState('a')
    return <TabBar type="pill" items={items} activeId={active} onChange={setActive} />
  },
}
