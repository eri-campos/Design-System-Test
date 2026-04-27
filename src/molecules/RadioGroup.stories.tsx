import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { RadioGroup } from './RadioGroup'

const meta: Meta<typeof RadioGroup> = {
  title: 'Molecules/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof RadioGroup>

const options = [
  { value: 'a', label: 'Radio option' },
  { value: 'b', label: 'Radio option' },
  { value: 'c', label: 'Radio option' },
]

const yesNo = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'na', label: 'N/A' },
]

export const Vertical: Story = {
  render: () => {
    const [v, set] = useState('a')
    return <RadioGroup options={options} value={v} onChange={set} />
  },
}

export const Horizontal: Story = {
  render: () => {
    const [v, set] = useState('yes')
    return <RadioGroup options={yesNo} value={v} onChange={set} layout="horizontal" />
  },
}
