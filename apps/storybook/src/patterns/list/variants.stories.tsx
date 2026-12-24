import { List } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { ListCanvas, listArgs, listParameters } from './list-fixtures.tsx'

const meta = preview.meta({
  args: listArgs,
  component: List,
  decorators: [ListCanvas],
  parameters: listParameters,
  tags: ['!autodocs'],
  title: 'Patterns/List/Variants',
})

/** For a row inside a list or card that already draws the border. */
export const Plain = meta.story({ args: { variant: 'plain' } })
