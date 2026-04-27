import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListItem } from './ListItem'

const meta: Meta<typeof ListItem> = {
  title: 'Atoms/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  args: { children: 'List item one' },
}
export default meta
type Story = StoryObj<typeof ListItem>

export const Default: Story = {}
export const WithoutIcon: Story = { args: { showIcon: false } }
export const WithDivider: Story = {
  render: () => (
    <div className="flex flex-col">
      <ListItem divider>List item one</ListItem>
      <ListItem divider>List item two</ListItem>
      <ListItem>List item three</ListItem>
    </div>
  ),
}
