import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@tc96/primitives/empty'
import preview from '../../../.storybook/preview'
import { EmptyCanvas, emptyArgs } from './empty-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Empty',
  component: Empty,
  subcomponents: {
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
  },
  tags: ['autodocs'],
  decorators: [EmptyCanvas],
  args: emptyArgs,
})

export const Default = meta.story()
