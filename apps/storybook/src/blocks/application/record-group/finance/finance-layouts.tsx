import {
  ArrowDownLeftIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
} from '@phosphor-icons/react'
import type { FinanceRecordDialogEntryType } from '@tc96/ui/blocks/application/record-dialog/finance'
import type { RecordGroupAddItem } from '@tc96/ui/patterns/records/group/core'

export const entryAddItems: readonly (RecordGroupAddItem & {
  id: FinanceRecordDialogEntryType
})[] = [
  {
    icon: <ArrowDownLeftIcon aria-hidden="true" />,
    id: 'income',
    label: 'Receita',
  },
  {
    icon: <ArrowUpRightIcon aria-hidden="true" />,
    id: 'expense',
    label: 'Despesa',
  },
  {
    icon: <ArrowsLeftRightIcon aria-hidden="true" />,
    id: 'transfer',
    label: 'Transferência',
  },
]
