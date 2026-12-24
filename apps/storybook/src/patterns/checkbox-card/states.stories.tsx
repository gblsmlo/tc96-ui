import { CheckboxCard } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { CheckboxCardCanvas, checkboxCardArgs } from './checkbox-card-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { ...checkboxCardArgs, onCheckedChange: fn() },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/CheckboxCard/States',
})

/** The card starts checked; the user can still uncheck it. */
export const Checked = meta.story({
  args: { defaultChecked: true },
})

/** The card cannot be checked or unchecked. */
export const Disabled = meta.story({
  args: { disabled: true },
})
