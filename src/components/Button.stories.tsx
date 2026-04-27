import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { PlusIcon, ChevronRightIcon } from './icons'

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'destructive'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    iconLeft: <PlusIcon />,
    iconRight: <ChevronRightIcon />,
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: { variant: 'primary' },
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const NoIcons: Story = {
  args: { iconLeft: undefined, iconRight: undefined },
}

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Button {...args} size={size} variant="primary">Primary</Button>
          <Button {...args} size={size} variant="secondary">Secondary</Button>
          <Button {...args} size={size} variant="destructive">Destructive</Button>
          <Button {...args} size={size} variant="primary" disabled>Disabled</Button>
        </div>
      ))}
    </div>
  ),
}
