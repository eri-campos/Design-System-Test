import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberInput } from './NumberInput'

const meta: Meta<typeof NumberInput> = {
  title: 'Atoms/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  args: { label: 'Quantity', defaultValue: 0 },
}
export default meta
type Story = StoryObj<typeof NumberInput>

export const Default: Story = {}
export const Filled: Story = { args: { defaultValue: 5 } }
export const Required: Story = { args: { required: true } }
export const Error: Story = { args: { error: 'Value out of range', defaultValue: 0 } }
export const Disabled: Story = { args: { disabled: true } }

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      <NumberInput label="Default" />
      <NumberInput label="Filled" defaultValue={5} />
      <NumberInput label="Required" required />
      <NumberInput label="Error" error="Value out of range" />
      <NumberInput label="Disabled" disabled />
    </div>
  ),
}
