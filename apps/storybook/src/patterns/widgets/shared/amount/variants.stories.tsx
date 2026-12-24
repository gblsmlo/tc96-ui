import { Amount } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { amountArgs } from './amount-fixtures.tsx'

const meta = preview.meta({
  args: amountArgs,
  component: Amount,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Shared/Amount/Variants',
})

/** For the main number of a card: the cents read quieter than the whole part. */
export const DimFraction = meta.story({ args: { dimFraction: true } })
