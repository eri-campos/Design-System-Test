import type { Meta, StoryObj } from '@storybook/react-vite'
import { List } from './List'

const meta: Meta<typeof List> = {
  title: 'Molecules/List',
  component: List,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof List>

const items = [
  { id: '1', label: 'List item one' },
  { id: '2', label: 'List item two' },
  { id: '3', label: 'List item three' },
  { id: '4', label: 'List item four' },
]

export const Default: Story = { render: () => <List items={items} onItemClick={() => {}} /> }
export const WithDividers: Story = {
  render: () => <List items={items} variant="dividers" onItemClick={() => {}} />,
}
export const WithoutIcons: Story = {
  render: () => <List items={items} showIcon={false} onItemClick={() => {}} />,
}
