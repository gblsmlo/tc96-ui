import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import { textArgs } from './text-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Text',
  component: Text,
  tags: ['autodocs'],
  args: textArgs,
})

export const Default = meta.story()
