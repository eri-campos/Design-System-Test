import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from './Radio'

const meta: Meta<typeof Radio> = {
  title: 'Atoms/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: {
    label: 'Radio option',
    disabled: false,
    name: 'radio-demo',
  },
}

export default meta
type Story = StoryObj<typeof Radio>

export const Unselected: Story = {}
export const Selected: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledSelected: Story = { args: { disabled: true, defaultChecked: true } }

export const AsGroup: Story = {
  render: () => (
    <div className="flex flex-col gap-3" role="radiogroup" aria-label="Choose an option">
      <Radio name="example" value="one" label="Option one" defaultChecked />
      <Radio name="example" value="two" label="Option two" />
      <Radio name="example" value="three" label="Option three" />
      <Radio name="example" value="four" label="Disabled option" disabled />
    </div>
  ),
}
