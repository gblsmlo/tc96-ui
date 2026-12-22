import { Textarea } from '@tc96/primitives/textarea'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  InvalidTextarea,
  TextareaCanvas,
  textareaArgs,
} from './textarea-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Textarea/States',
  component: Textarea,
  tags: ['!autodocs'],
  decorators: [TextareaCanvas],
  args: { ...textareaArgs, onChange: fn() },
})

/** The text cannot be edited yet; the user cannot focus it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The text was refused; the user edits it and sends again. */
export const Invalid = meta.story({
  args: { 'aria-invalid': true },
  render: (args) => <InvalidTextarea {...args} />,
})
