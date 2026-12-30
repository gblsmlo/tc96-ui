import { CheckboxCard } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  CheckboxCardCanvas,
  checkboxCardControls,
} from './checkbox-card-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    description: 'Describe what checking the box does.',
    onCheckedChange: fn(),
    title: 'Label text',
  },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  parameters: { controls: checkboxCardControls },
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
