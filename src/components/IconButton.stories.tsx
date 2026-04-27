import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './IconButton'
import { PlusIcon } from './icons'

const meta: Meta<typeof IconButton> = {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    disabled: { control: 'boolean' },
    badge: { control: { type: 'number', min: 0, max: 120 } },
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    icon: <PlusIcon />,
    'aria-label': 'Add',
  },
}

export default meta
type Story = StoryObj<typeof IconButton>

export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Disabled: Story = { args: { disabled: true } }
export const WithBadge: Story = { args: { size: 'lg', badge: 3 } }

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <IconButton {...args} size="sm" />
      <IconButton {...args} size="md" />
      <IconButton {...args} size="lg" />
      <IconButton {...args} size="xl" />
    </div>
  ),
}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <IconButton {...args} size={size} variant="primary" />
          <IconButton {...args} size={size} variant="secondary" />
          <IconButton {...args} size={size} variant="primary" disabled />
          <IconButton {...args} size={size} variant="secondary" disabled />
        </div>
      ))}
    </div>
  ),
}
