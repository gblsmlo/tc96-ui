import { Textarea } from '@tc96/primitives/textarea'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { TextareaCanvas, textareaArgs } from './textarea-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  decorators: [TextareaCanvas],
  args: { ...textareaArgs, onChange: fn() },
})

export const Default = meta.story()
