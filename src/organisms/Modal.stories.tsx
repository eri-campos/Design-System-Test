import type { Meta, StoryObj } from '@storybook/react-vite'
import { Modal } from './Modal'

const meta: Meta<typeof Modal> = {
  title: 'Organisms/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: { title: 'Modal title', children: 'Modal body content.' },
}
export default meta
type Story = StoryObj<typeof Modal>

export const Default: Story = {}
export const Destructive: Story = { args: { variant: 'destructive' } }

export const Both: Story = {
  render: () => (
    <div className="flex gap-6 flex-wrap">
      <Modal title="Modal title">Modal body content.</Modal>
      <Modal title="Modal title" variant="destructive">Modal body content.</Modal>
    </div>
  ),
}
