import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { NavBar } from './NavBar'

function HomeIcon() { return <Svg d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" extra={<polyline points="9 22 9 12 15 12 15 22" />} /> }
function SearchIcon() { return <Svg d="M21 21l-4.35-4.35" extra={<circle cx="11" cy="11" r="8" />} /> }
function HeartIcon() { return <Svg d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" /> }
function UserIcon() { return <Svg d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" extra={<circle cx="12" cy="7" r="4" />} /> }

function Svg({ d, extra }: { d: string; extra?: React.ReactNode }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {extra}
      <path d={d} />
    </svg>
  )
}

const meta: Meta<typeof NavBar> = {
  title: 'Organisms/NavBar',
  component: NavBar,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof NavBar>

const items = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'search', label: 'Search', icon: <SearchIcon /> },
  { id: 'favorites', label: 'Favorites', icon: <HeartIcon /> },
  { id: 'profile', label: 'Profile', icon: <UserIcon /> },
]

export const Default: Story = {
  render: () => {
    const [active, setActive] = useState('home')
    return <NavBar items={items} activeId={active} onChange={setActive} />
  },
}
