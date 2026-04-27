import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from './Slider'

const meta: Meta<typeof Slider> = {
  title: 'Atoms/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: { label: 'Slider label', defaultValue: 30 },
}
export default meta
type Story = StoryObj<typeof Slider>

export const Continuous: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Discrete: Story = { args: { ticks: [0, 25, 50, 75, 100], defaultValue: 50 } }
export const Range: Story = { args: { range: true, defaultValue: [25, 75] } as never }

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Slider label="Continuous" defaultValue={30} />
      <Slider label="Disabled" defaultValue={30} disabled />
      <Slider label="Discrete" defaultValue={50} ticks={[0, 25, 50, 75, 100]} step={25} />
      <Slider label="Range" range defaultValue={[25, 75]} />
    </div>
  ),
}
