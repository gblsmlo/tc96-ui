import { Field } from '@tc96/primitives/field'
import preview from '../../../.storybook/preview'
import { FieldColumn, NameField, SizeRadioField } from './field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Field/States',
  component: Field,
  tags: ['!autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
})

/** The field is not available; the user cannot focus or change the control. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The value is wrong; the user reads the error under the control and fixes it. */
export const Invalid = meta.story({ args: { invalid: true } })

/** One option is not available; the user can still choose the others. */
export const DisabledItem = meta.story({
  render: (args) => <SizeRadioField {...args} disabledOption="Large" />,
})
