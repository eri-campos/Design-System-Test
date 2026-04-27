import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fab } from './Fab'
import { PlusIcon, ChatBubbleIcon } from './icons'

const meta: Meta<typeof Fab> = {
  title: 'Atoms/Fab',
  component: Fab,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
  },
  args: {
    variant: 'primary',
    icon: <PlusIcon />,
    'aria-label': 'Create',
  },
}

export default meta
type Story = StoryObj<typeof Fab>

export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = {
  args: { variant: 'secondary', icon: <ChatBubbleIcon />, 'aria-label': 'Chat' },
}

export const BothVariants: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-6">
      <Fab variant="primary" icon={<PlusIcon />} aria-label="Create" />
      <Fab variant="secondary" icon={<ChatBubbleIcon />} aria-label="Chat" />
    </div>
  ),
}
