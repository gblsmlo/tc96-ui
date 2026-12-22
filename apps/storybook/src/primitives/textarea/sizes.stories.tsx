import { Textarea } from '@tc96/primitives/textarea'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { TextareaCanvas, textareaArgs } from './textarea-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Textarea/Sizes',
  component: Textarea,
  tags: ['!autodocs'],
  decorators: [TextareaCanvas],
  args: { ...textareaArgs, onChange: fn() },
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
