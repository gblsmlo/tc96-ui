import {
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
} from '@tc96/primitives/card'
import preview from '../../../.storybook/preview'
import { CardCanvas } from '../card/card-fixtures.tsx'
import { SampleFrame } from './card-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CardFrame',
  component: CardFrame,
  subcomponents: {
    CardFrameAction,
    CardFrameDescription,
    CardFrameFooter,
    CardFrameHeader,
    CardFrameTitle,
  },
  tags: ['autodocs'],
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

export const Default = meta.story()
