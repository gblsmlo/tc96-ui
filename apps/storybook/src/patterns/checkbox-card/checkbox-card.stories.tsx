import { CheckboxCard } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CheckboxCardCanvas, checkboxCardArgs } from './checkbox-card-fixtures'

const meta = preview.meta({
  args: { ...checkboxCardArgs, onCheckedChange: fn() },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  tags: ['autodocs'],
  title: 'Patterns/CheckboxCard',
})

export const Default = meta.story()
