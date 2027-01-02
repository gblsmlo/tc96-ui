import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { stateLabels } from '@tc96/primitives/lib/vocabulary'

export const feesRecordGroupSchema = defineRecordGroup({
  add: {},
  display: 'metrics',
  labels: {
    add: 'Record fees',
    empty: 'No fees recorded',
    loading: 'Loading fees',
  },
  metrics: [
    { icon: 'moneyIn', id: 'received', label: 'Received' },
    { icon: 'due', id: 'open', label: stateLabels.open },
    { icon: 'overdue', id: 'overdue', label: stateLabels.overdue },
    { icon: 'success', id: 'successFee', label: 'Expected success fee' },
  ],
  title: 'Fees',
})
