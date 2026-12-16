import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardFrame } from '@tc96/primitives/card'
import { expect } from 'storybook/test'
import { CardCanvas } from '../card/card-fixtures.tsx'
import {
  FrameWithStackedCards,
  frameDescription,
  frameTitle,
  SampleFrame,
} from './card-frame-fixtures.tsx'

const meta = {
  title: 'Primitives/CardFrame/Behaviors',
  component: CardFrame,
  tags: ['!autodocs'],
  argTypes: { render: { control: false } },
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  render: (args) => <SampleFrame {...args} />,
} satisfies Meta<typeof CardFrame>

export default meta

type Story = StoryObj<typeof meta>

export const ActionIsCenteredBesideTheHeader: Story = {
  play: async ({ canvas }) => {
    const titleBox = canvas.getByText(frameTitle).getBoundingClientRect()
    const descriptionBox = canvas
      .getByText(frameDescription)
      .getBoundingClientRect()
    const action = canvas
      .getByRole('button', { name: 'Add' })
      .getBoundingClientRect()
    await expect(descriptionBox.left).toBe(titleBox.left)
    await expect(action.left).toBeGreaterThan(titleBox.right)
    const headerMiddle = (titleBox.top + descriptionBox.bottom) / 2
    const actionMiddle = (action.top + action.bottom) / 2
    await expect(Math.abs(headerMiddle - actionMiddle)).toBeLessThanOrEqual(1)
  },
}

export const StackedCardsOverlapTheirBorders: Story = {
  render: (args) => <FrameWithStackedCards {...args} />,
  play: async ({ canvas }) => {
    const card = (text: string) => {
      const found = canvas.getByText(text).closest('[data-slot="card"]')
      if (!found) throw new Error(`No card holds "${text}"`)
      return found.getBoundingClientRect()
    }
    const first = card('The first card holds one group.')
    const second = card('The second card holds another group.')
    await expect(Math.round(first.bottom - second.top)).toBe(2)
  },
}
