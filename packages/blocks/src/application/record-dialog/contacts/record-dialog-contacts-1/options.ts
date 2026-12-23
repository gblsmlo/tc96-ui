import {
  createVocabularyOptions,
  defineStatusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import type {
  RecordDialogContacts1Labels,
  RecordDialogContacts1Tag,
} from './types'

const recordDialogContacts1StageAppearance = defineStatusAppearance({
  customer: 'done',
  inactive: 'canceled',
  none: 'backlog',
  qualified: 'in-progress',
})

export function createRecordDialogContacts1StageOptions(
  labels: RecordDialogContacts1Labels,
): readonly PropertyOption[] {
  return createVocabularyOptions(
    ['none', 'qualified', 'customer', 'inactive'],
    recordDialogContacts1StageAppearance,
    {
      customer: labels.stageCustomer,
      inactive: labels.stageInactive,
      none: labels.stageNone,
      qualified: labels.stageQualified,
    },
  )
}

export function createRecordDialogContacts1DocumentTypeOptions(
  labels: RecordDialogContacts1Labels,
): readonly PropertyOption[] {
  return [
    { label: labels.documentTypeCpf, value: 'cpf' },
    { label: labels.documentTypeCnpj, value: 'cnpj' },
  ]
}

export const defaultRecordDialogContacts1TagOptions: readonly PropertyOption<RecordDialogContacts1Tag>[] =
  [
    { label: 'Decision maker', value: 'decision-maker' },
    { label: 'Referral', value: 'referral' },
    { label: 'Event', value: 'event' },
    { label: 'Newsletter', value: 'newsletter' },
    { label: 'VIP', value: 'vip' },
  ]
