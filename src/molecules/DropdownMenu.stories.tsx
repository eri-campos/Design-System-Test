import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { DropdownMenu } from './DropdownMenu'

const meta: Meta<typeof DropdownMenu> = {
  title: 'Molecules/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof DropdownMenu>

const options = [
  { id: '1', label: 'Option one' },
  { id: '2', label: 'Option two' },
  { id: '3', label: 'Option three' },
  { id: '4', label: 'Option four' },
]

export const Default: Story = {
  render: () => <DropdownMenu options={options} onSelect={() => {}} />,
}

export const WithSelection: Story = {
  render: () => {
    const [sel, setSel] = useState('2')
    return <DropdownMenu options={options} selectedId={sel} onSelect={setSel} />
  },
}

export const WithCheckboxes: Story = {
  render: () => {
    const [state, setState] = useState<Record<string, boolean>>({ '1': false, '2': true, '3': false, '4': false })
    const opts = options.map((o) => ({ ...o, checkbox: true, checked: state[o.id] }))
    return (
      <DropdownMenu
        options={opts}
        onCheckedChange={(id, v) => setState((p) => ({ ...p, [id]: v }))}
      />
    )
  },
}

export const WithDisabled: Story = {
  render: () => (
    <DropdownMenu
      options={[
        { id: '1', label: 'Option one' },
        { id: '2', label: 'Option two' },
        { id: '3', label: 'Option three', disabled: true },
        { id: '4', label: 'Option four' },
      ]}
      selectedId="2"
    />
  ),
}
