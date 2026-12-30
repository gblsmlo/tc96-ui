import { CheckboxCard } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  CheckboxCardCanvas,
  checkboxCardControls,
} from './checkbox-card-fixtures'

const meta = preview.meta({
  args: {
    description: 'Describe what checking the box does.',
    onCheckedChange: fn(),
    title: 'Label text',
  },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  parameters: { controls: checkboxCardControls },
  tags: ['autodocs'],
  title: 'Patterns/CheckboxCard',
})

export const Default = meta.story()
