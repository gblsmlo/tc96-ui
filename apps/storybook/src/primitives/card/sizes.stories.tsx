import { Card } from '@tc96/primitives/card'
import preview from '../../../.storybook/preview'
import { CardCanvas, CardWithSeparators } from './card-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Card/Sizes',
  component: Card,
  tags: ['!autodocs'],
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  argTypes: { render: { control: false } },
  render: (args) => <CardWithSeparators {...args} />,
})

export const Compact = meta.story({ args: { density: 'compact' } })

export const Medium = meta.story({ args: { density: 'medium' } })
