import { Textarea } from '@tc96/primitives/textarea'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledTextarea,
  SupportForm,
  TextareaCanvas,
  TextareaInField,
  TextareaWithButton,
  textareaArgs,
} from './textarea-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Textarea/Layouts',
  component: Textarea,
  tags: ['!autodocs'],
  decorators: [TextareaCanvas],
  args: { ...textareaArgs, onChange: fn() },
})

/** When the screen shows a name for the text. */
export const LabelAbove = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <LabeledTextarea {...args} />,
})

/** When the user needs a hint about what to write. */
export const LabelAboveAndDescriptionBelow = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <TextareaInField {...args} />,
})

/** When the text is sent by a button of its own. */
export const ButtonBelow = meta.story({
  render: (args) => <TextareaWithButton {...args} />,
})

/** When the text is a required field of a form. */
export const FieldAndSubmitButton = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <SupportForm {...args} />,
})
