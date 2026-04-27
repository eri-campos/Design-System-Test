import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'

const placeholder = (
  <div
    className="w-full h-full"
    style={{
      backgroundImage:
        'repeating-conic-gradient(#e4e7e6 0 25%, #ffffff 0 50%)',
      backgroundSize: '20px 20px',
    }}
  />
)

const meta: Meta<typeof Card> = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Title',
    body: 'Card body text.',
    footer: 'Footer',
    image: placeholder,
  },
}
export default meta
type Story = StoryObj<typeof Card>

export const Elevated: Story = { args: { style: 'elevated' } }
export const Outlined: Story = { args: { style: 'outlined' } }
export const Interactive: Story = { args: { style: 'interactive' } }
export const Selected: Story = { args: { style: 'selected' } }

export const WithoutImage: Story = { args: { showImage: false } }

export const AllStyles: Story = {
  render: () => (
    <div className="flex gap-6 flex-wrap">
      {(['elevated', 'outlined', 'interactive', 'selected'] as const).map((s) => (
        <Card key={s} style={s} title="Title" body="Card body text." footer="Footer" image={placeholder} />
      ))}
    </div>
  ),
}
