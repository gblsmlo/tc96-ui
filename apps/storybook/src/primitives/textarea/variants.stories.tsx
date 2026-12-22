import { Textarea } from '@tc96/primitives/textarea'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { TextareaCanvas, textareaArgs } from './textarea-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Textarea/Variants',
  component: Textarea,
  tags: ['!autodocs'],
  decorators: [TextareaCanvas],
  args: { ...textareaArgs, onChange: fn() },
})

/** For use inside a box that already draws the border, such as an input group. */
export const Unstyled = meta.story({ args: { unstyled: true } })
