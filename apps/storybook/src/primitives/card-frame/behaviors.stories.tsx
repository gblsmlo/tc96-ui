import { CardFrame } from '@tc96/primitives/card'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CardCanvas } from '../card/card-fixtures.tsx'
import {
  FrameWithStackedCards,
  frameDescription,
  frameTitle,
  SampleFrame,
} from './card-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CardFrame/Behaviors',
  component: CardFrame,
  tags: ['!autodocs'],
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  argTypes: { render: { control: false } },
  render: (args) => <SampleFrame {...args} />,
})

export const ActionIsCenteredBesideTheHeader = meta.story({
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
})

export const StackedCardsOverlapTheirBorders = meta.story({
  render: (args) => <FrameWithStackedCards {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByTestId('first-card').getBoundingClientRect()
    const second = canvas.getByTestId('second-card').getBoundingClientRect()
    await expect(Math.round(first.bottom - second.top)).toBe(2)
  },
})
