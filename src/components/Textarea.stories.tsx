import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './Textarea'

const meta: Meta<typeof Textarea> = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'Label',
    placeholder: 'Enter your text here...',
    required: false,
    disabled: false,
    showCharacterCount: false,
  },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {}
export const WithHelperText: Story = { args: { helperText: 'Describe the issue in your own words' } }
export const WithValue: Story = {
  args: {
    defaultValue:
      'This is a longer text entry that demonstrates how the textarea handles multiple lines of content.',
  },
}
export const WithCharacterCount: Story = {
  args: { showCharacterCount: true, maxLength: 250, defaultValue: 'Some text' },
}
export const WithError: Story = {
  args: {
    defaultValue: 'Something was entered',
    error: 'Error message',
  },
}
export const Disabled: Story = { args: { disabled: true } }
