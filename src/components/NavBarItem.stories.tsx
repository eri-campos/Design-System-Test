import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavBarItem } from './NavBarItem'

function HomeIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

const meta: Meta<typeof NavBarItem> = {
  title: 'Atoms/NavBarItem',
  component: NavBarItem,
  tags: ['autodocs'],
  args: { label: 'Tab', icon: <HomeIcon /> },
}
export default meta
type Story = StoryObj<typeof NavBarItem>

export const Active: Story = { args: { active: true } }
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }

export const AllStates: Story = {
  render: () => (
    <div className="inline-flex gap-4">
      <NavBarItem label="Tab" icon={<HomeIcon />} active />
      <NavBarItem label="Tab" icon={<HomeIcon />} />
      <NavBarItem label="Tab" icon={<HomeIcon />} disabled />
    </div>
  ),
}
