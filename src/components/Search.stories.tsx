import type { Meta, StoryObj } from '@storybook/react-vite'
import { Search } from './Search'

const meta: Meta<typeof Search> = {
  title: 'Atoms/Search',
  component: Search,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search...',
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof Search>

export const Default: Story = {}
export const WithValue: Story = { args: { defaultValue: 'Search query' } }
export const Disabled: Story = { args: { disabled: true } }
