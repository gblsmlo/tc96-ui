import { Stack } from '@tc96/primitives/stack'
import preview from '../../../.storybook/preview'
import { stackArgs } from './stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: {
    controls: { include: ['direction', 'gap', 'align', 'justify', 'wrap'] },
    docs: {
      description: {
        component:
          'Lays its children in one direction with an even gap. Use it for a single row or column. For a grid of rows and columns, use Grid.',
      },
    },
  },
  args: stackArgs,
  argTypes: { render: { control: false } },
})

export const Default = meta.story()
