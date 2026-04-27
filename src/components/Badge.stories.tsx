import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'
import { CheckIcon, AlertIcon, StarIcon } from './icons'

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'warning', 'neutral'],
    },
    subtle: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Badge',
    variant: 'primary',
    subtle: false,
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Success: Story = { args: { variant: 'success' } }
export const Error: Story = { args: { variant: 'error' } }
export const Warning: Story = { args: { variant: 'warning' } }
export const Neutral: Story = { args: { variant: 'neutral' } }

export const Subtle: Story = { args: { subtle: true, variant: 'success' } }

export const WithIcon: Story = {
  args: { variant: 'success', icon: <CheckIcon /> },
}

export const AllFilled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="primary">Badge</Badge>
      <Badge variant="secondary">Badge</Badge>
      <Badge variant="success">Badge</Badge>
      <Badge variant="error">Badge</Badge>
      <Badge variant="warning">Badge</Badge>
      <Badge variant="neutral">Badge</Badge>
    </div>
  ),
}

export const AllSubtle: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge subtle variant="primary">Badge</Badge>
      <Badge subtle variant="success">Badge</Badge>
      <Badge subtle variant="error">Badge</Badge>
      <Badge subtle variant="warning">Badge</Badge>
      <Badge subtle variant="neutral">Badge</Badge>
    </div>
  ),
}

export const WithIcons: Story = {
  args: {
    subtle: false,
  },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="success" icon={<CheckIcon />}>Badge</Badge>
      <Badge {...args} variant="error" icon={<AlertIcon />}>Badge</Badge>
      <Badge {...args} variant="neutral" icon={<StarIcon />}>Badge</Badge>
    </div>
  ),
}
