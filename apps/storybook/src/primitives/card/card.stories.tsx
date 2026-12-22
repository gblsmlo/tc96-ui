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
import preview from '../../../.storybook/preview'
import { CardCanvas, SampleCard } from './card-fixtures.tsx'

const meta = preview.meta({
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
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  argTypes: { render: { control: false } },
  render: (args) => <SampleCard {...args} />,
})

export const Default = meta.story()
