import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { CardCanvas, SampleCard } from './card-fixtures.tsx'

const meta = {
  title: 'Primitives/Card',
  component: Card,
  subcomponents: {
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardPanel,
    CardTitle,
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
  render: (args) => <SampleCard {...args} />,
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
