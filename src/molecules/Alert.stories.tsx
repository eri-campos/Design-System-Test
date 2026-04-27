import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './Alert'

const meta: Meta<typeof Alert> = {
  title: 'Molecules/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Alert title', description: 'Alert description text.', onClose: () => {} },
}
export default meta
type Story = StoryObj<typeof Alert>

export const Info: Story = { args: { type: 'info' } }
export const Success: Story = { args: { type: 'success' } }
export const Warning: Story = { args: { type: 'warning' } }
export const Error: Story = { args: { type: 'error' } }

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert type="info" title="Alert title" description="Alert description text." onClose={() => {}} />
      <Alert type="success" title="Alert title" description="Alert description text." onClose={() => {}} />
      <Alert type="warning" title="Alert title" description="Alert description text." onClose={() => {}} />
      <Alert type="error" title="Alert title" description="Alert description text." onClose={() => {}} />
    </div>
  ),
}
