import { Checkbox } from '@tc96/primitives/checkbox'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  type CheckboxStoryArgs,
  checkboxArgs,
  LabeledCheckbox,
} from './checkbox-fixtures.tsx'

const meta = preview.type<{ args: CheckboxStoryArgs }>().meta({
  title: 'Primitives/Checkbox/States',
  component: Checkbox,
  tags: ['!autodocs'],
  args: { ...checkboxArgs, onCheckedChange: fn() },
  argTypes: { render: { control: false } },
  render: (args) => <LabeledCheckbox {...args} />,
})

/** The option is on; the user can uncheck it. */
export const Checked = meta.story({ args: { defaultChecked: true } })

/** Some of the options it stands for are on; a click checks it. */
export const Indeterminate = meta.story({ args: { indeterminate: true } })

/** The option cannot change now; the user cannot focus or toggle it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The value is shown but locked; the user can focus it but not toggle it. */
export const ReadOnly = meta.story({
  args: { defaultChecked: true, readOnly: true },
})

/** The value is rejected; the user reads why and checks the box. */
export const Invalid = meta.story({
  args: { 'aria-invalid': true, description: 'Check the box to continue.' },
})
