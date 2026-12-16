import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardFrame } from '@tc96/primitives/card'
import { CardCanvas } from '../card/card-fixtures.tsx'
import {
  FrameWithMemberList,
  FrameWithoutAction,
  FrameWithoutFooter,
  FrameWithStackedCards,
} from './card-frame-fixtures.tsx'

const meta = {
  title: 'Primitives/CardFrame/Layouts',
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
} satisfies Meta<typeof CardFrame>

export default meta

type Story = StoryObj<typeof meta>

/** When several cards belong to one group and should read as one block. */
export const StackedCards: Story = {
  render: (args) => <FrameWithStackedCards {...args} />,
}

/** When a list of records sits in one card inside the frame. */
export const ListInCard: Story = {
  render: (args) => <FrameWithMemberList {...args} />,
}

/** When the group has no action of its own. */
export const WithoutAction: Story = {
  render: (args) => <FrameWithoutAction {...args} />,
}

/** When the group has no note to close it. */
export const WithoutFooter: Story = {
  render: (args) => <FrameWithoutFooter {...args} />,
}
