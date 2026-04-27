import type { Meta, StoryObj } from '@storybook/react-vite'
import { Chip } from './Chip'
import { CheckIcon, XIcon } from './icons'

const meta: Meta<typeof Chip> = {
  title: 'Atoms/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { label: 'HVAC' },
}
export default meta
type Story = StoryObj<typeof Chip>

const iconProps = { width: 16, height: 16, strokeWidth: 2.5 } as const

export const Default: Story = {}
export const Selected: Story = { args: { selected: true } }
export const Disabled: Story = { args: { disabled: true } }

export const WithLeftIcon: Story = {
  args: { leadingIcon: <CheckIcon {...iconProps} /> },
}
export const WithRightIcon: Story = {
  args: { trailingIcon: <XIcon {...iconProps} /> },
}
export const WithAvatar: Story = { args: { avatar: 'EK' } }
export const WithEverything: Story = {
  args: {
    avatar: 'EK',
    leadingIcon: <CheckIcon {...iconProps} />,
    trailingIcon: <XIcon {...iconProps} />,
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Chip label="HVAC" />
      <Chip label="HVAC" selected />
      <Chip label="HVAC" disabled />
    </div>
  ),
}

export const WithSlots: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Chip label="HVAC" avatar="EK" />
      <Chip label="HVAC" leadingIcon={<CheckIcon {...iconProps} />} />
      <Chip label="HVAC" trailingIcon={<XIcon {...iconProps} />} />
      <Chip label="HVAC" selected avatar="EK" />
      <Chip label="HVAC" selected leadingIcon={<CheckIcon {...iconProps} />} />
      <Chip label="HVAC" selected trailingIcon={<XIcon {...iconProps} />} />
    </div>
  ),
}
