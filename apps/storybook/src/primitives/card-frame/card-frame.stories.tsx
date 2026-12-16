import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
} from '@tc96/primitives/card'
import { CardCanvas } from '../card/card-fixtures.tsx'
import { SampleFrame } from './card-frame-fixtures.tsx'

const meta = {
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

export const Default: Story = {}
