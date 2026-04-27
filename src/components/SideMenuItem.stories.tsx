import type { Meta, StoryObj } from '@storybook/react-vite'
import { SideMenuItem } from './SideMenuItem'

function HomeIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

const meta: Meta<typeof SideMenuItem> = {
  title: 'Atoms/SideMenuItem',
  component: SideMenuItem,
  tags: ['autodocs'],
  args: { label: 'Menu Item', icon: <HomeIcon /> },
}
export default meta
type Story = StoryObj<typeof SideMenuItem>

export const Active: Story = { args: { active: true } }
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <SideMenuItem label="Menu Item" icon={<HomeIcon />} active />
      <SideMenuItem label="Menu Item" icon={<HomeIcon />} />
      <SideMenuItem label="Menu Item" icon={<HomeIcon />} disabled />
    </div>
  ),
}
