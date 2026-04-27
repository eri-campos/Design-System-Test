import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { SideMenu } from './SideMenu'

function Svg({ d, extra }: { d: string; extra?: React.ReactNode }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {extra}
      <path d={d} />
    </svg>
  )
}
const HomeIcon = () => <Svg d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" extra={<polyline points="9 22 9 12 15 12 15 22" />} />
const SettingsIcon = () => <Svg d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" extra={<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />} />
const InboxIcon = () => <Svg d="M22 12h-6l-2 3h-4l-2-3H2" extra={<path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />} />

const meta: Meta<typeof SideMenu> = {
  title: 'Organisms/SideMenu',
  component: SideMenu,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SideMenu>

const items = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'inbox', label: 'Inbox', icon: <InboxIcon /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
]

export const Default: Story = {
  render: () => {
    const [active, setActive] = useState('home')
    return <SideMenu appName="AppName" items={items} activeId={active} onChange={setActive} />
  },
}
