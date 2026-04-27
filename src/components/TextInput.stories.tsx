import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInput } from './TextInput'
import { ChevronDownIcon, SearchIcon } from './icons'

const meta: Meta<typeof TextInput> = {
  title: 'Atoms/TextInput',
  component: TextInput,
  tags: ['autodocs'],
  args: {
    label: 'Label',
    placeholder: 'Select an option',
    required: false,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof TextInput>

export const Default: Story = {}
export const WithValue: Story = { args: { defaultValue: 'Selected option' } }
export const Required: Story = { args: { required: true } }
export const Disabled: Story = { args: { disabled: true } }
export const WithHelperText: Story = { args: { helperText: 'Optional hint for the user' } }
export const WithError: Story = {
  args: { defaultValue: 'Selected option', error: 'Error message' },
}
export const WithIcons: Story = {
  args: {
    iconLeft: <SearchIcon />,
    iconRight: <ChevronDownIcon />,
  },
}
