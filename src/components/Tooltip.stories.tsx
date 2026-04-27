import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './Tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { text: 'Tooltip text', children: <button className="px-3 py-2 rounded bg-button-primary-bg text-button-primary-text text-sm">Hover me</button> },
  decorators: [(Story) => <div className="p-16 flex justify-center"><Story /></div>],
}
export default meta
type Story = StoryObj<typeof Tooltip>

export const Top: Story = { args: { position: 'top' } }
export const Bottom: Story = { args: { position: 'bottom' } }
export const Left: Story = { args: { position: 'left' } }
export const Right: Story = { args: { position: 'right' } }

export const AllPositions: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-16">
      {(['top', 'bottom', 'left', 'right'] as const).map((p) => (
        <Tooltip key={p} text={`Tooltip ${p}`} position={p}>
          <button className="px-3 py-2 rounded bg-button-primary-bg text-button-primary-text text-sm capitalize">{p}</button>
        </Tooltip>
      ))}
    </div>
  ),
}
