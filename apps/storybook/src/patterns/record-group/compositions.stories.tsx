import { RecordGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ContractInstallments,
  ContractMetrics,
  RecordGroupCanvas,
  recordGroupArgs,
} from './record-group-fixtures'

const meta = preview.meta({
  args: {
    ...recordGroupArgs,
    add: { ...recordGroupArgs.add, onClick: fn() },
  },
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/RecordGroup/Compositions',
})

/** For records the user opens, one per line. */
export const List = meta.story({ args: { children: <ContractInstallments /> } })

/** For figures the user compares at a glance. */
export const Metrics = meta.story({ args: { children: <ContractMetrics /> } })
