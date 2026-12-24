import {
  TransactionList,
  TransactionListItem,
  TransactionsWidget,
} from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { transactionsWidgetArgs } from './transactions-widget-fixtures.tsx'

const meta = preview.meta({
  args: transactionsWidgetArgs,
  component: TransactionsWidget,
  decorators: [WidgetCanvas],
  subcomponents: { TransactionList, TransactionListItem },
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/TransactionsWidget',
})

export const Default = meta.story()
