import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  domainStateCategory,
  propertyLabels,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'

/** The state of money that arrived, with the value the finance records give it. */
export const settledOption = {
  appearance: { kind: 'status', value: domainStateCategory.paid },
  label: stateLabels.paid,
  value: 'settled',
} as const

export const clientGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'client',
  iconVariant: 'plain',
  labels: {
    add: 'Choose a client',
    empty: 'No linked client',
    loading: 'Loading client',
  },
  title: propertyLabels.client,
})

export const casesGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'case',
  iconVariant: 'plain',
  labels: {
    add: 'Choose a case or lawsuit',
    empty: 'No linked case or lawsuit',
    loading: 'Loading case or lawsuit',
  },
  title: propertyLabels.case,
})
