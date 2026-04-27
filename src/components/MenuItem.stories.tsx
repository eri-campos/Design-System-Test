import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { MenuItem } from './MenuItem'

const meta: Meta<typeof MenuItem> = {
  title: 'Atoms/MenuItem',
  component: MenuItem,
  tags: ['autodocs'],
  args: { children: 'Option one' },
}
export default meta
type Story = StoryObj<typeof MenuItem>

export const Default: Story = {}
export const Active: Story = { args: { active: true, children: 'Option two' } }
export const Disabled: Story = { args: { disabled: true, children: 'Option three' } }
export const WithCheckbox: Story = {
  render: () => {
    const [v, set] = useState(false)
    return <MenuItem checkbox checked={v} onCheckedChange={set}>Checkbox label</MenuItem>
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col border border-input-border-default rounded overflow-hidden w-[220px]">
      <MenuItem>Option one</MenuItem>
      <MenuItem checkbox>Checkbox label</MenuItem>
      <MenuItem active>Option two</MenuItem>
      <MenuItem disabled>Option three</MenuItem>
    </div>
  ),
}
