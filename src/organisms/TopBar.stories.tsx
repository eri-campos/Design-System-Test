import type { Meta, StoryObj } from '@storybook/react-vite'
import { TopBar } from '../molecules/TopBar'

const meta: Meta<typeof TopBar> = {
  title: 'Organisms/TopBar',
  component: TopBar,
  tags: ['autodocs'],
  args: { title: 'App Title', avatar: 'EK' },
}
export default meta
type Story = StoryObj<typeof TopBar>

export const Default: Story = {}
export const WithoutSearch: Story = { args: { showSearch: false } }
export const WithoutAlerts: Story = { args: { showAlerts: false } }
