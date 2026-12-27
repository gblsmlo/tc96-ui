import { RecordGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ContractMetrics,
  ContractRows,
  historyFooter,
  InstallmentsListGroup,
  RecordGroupCanvas,
  recordGroupArgs,
} from './record-group-fixtures'

const meta = preview.meta({
  args: recordGroupArgs,
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/RecordGroup/Compositions',
})

/** For the values of one record, each beside its label. */
export const Fields = meta.story({ args: { children: <ContractRows /> } })

/** For records the user opens, one per line, with the filter beside the add button, the commands of each row in its menu and the history below. */
export const List = meta.story({
  args: {
    footer: historyFooter,
    onAdd: fn(),
    onItemAction: fn(),
    title: 'Installments',
  },
  render: (args) => <InstallmentsListGroup {...args} />,
})

/** For figures the user compares at a glance. */
export const Metrics = meta.story({ args: { children: <ContractMetrics /> } })
