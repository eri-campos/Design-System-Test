import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimePicker } from './TimePicker'

const meta: Meta<typeof TimePicker> = {
  title: 'Organisms/TimePicker',
  component: TimePicker,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof TimePicker>

export const Default: Story = {
  render: () => <TimePicker defaultValue={{ hour: 9, minute: 30, meridiem: 'AM' }} />,
}
