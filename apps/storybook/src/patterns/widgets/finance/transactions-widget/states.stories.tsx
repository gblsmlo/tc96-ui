import { TransactionsWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { transactionsWidgetArgs } from './transactions-widget-fixtures.tsx'

const meta = preview.meta({
  args: transactionsWidgetArgs,
  component: TransactionsWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Finance/TransactionsWidget/States',
})

/** No transaction to show: `emptyLabel` takes the place of the list. */
export const Empty = meta.story({ args: { transactions: [] } })
