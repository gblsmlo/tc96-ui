import { Amount } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { amountArgs } from './amount-fixtures.tsx'

const meta = preview.meta({
  args: amountArgs,
  component: Amount,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/Amount',
})

export const Default = meta.story()
