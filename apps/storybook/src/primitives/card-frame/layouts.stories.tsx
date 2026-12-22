import { CardFrame } from '@tc96/primitives/card'
import preview from '../../../.storybook/preview'
import { CardCanvas } from '../card/card-fixtures.tsx'
import {
  FrameWithMemberList,
  FrameWithoutAction,
  FrameWithoutFooter,
  FrameWithStackedCards,
} from './card-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CardFrame/Layouts',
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
})

/** When several cards belong to one group and should read as one block. */
export const StackedCards = meta.story({
  render: (args) => <FrameWithStackedCards {...args} />,
})

/** When a list of records sits in one card inside the frame. */
export const ListInCard = meta.story({
  render: (args) => <FrameWithMemberList {...args} />,
})

/** When the group has no action of its own. */
export const WithoutAction = meta.story({
  render: (args) => <FrameWithoutAction {...args} />,
})

/** When the group has no note to close it. */
export const WithoutFooter = meta.story({
  render: (args) => <FrameWithoutFooter {...args} />,
})
