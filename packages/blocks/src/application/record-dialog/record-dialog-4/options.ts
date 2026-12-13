import {
  createVocabularyOptions,
  defineStatusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { RecordDialog4Labels, RecordDialog4Tag } from './types'

const recordDialog4StageAppearance = defineStatusAppearance({
  customer: 'done',
  inactive: 'canceled',
  none: 'backlog',
  qualified: 'in-progress',
})

export function createRecordDialog4StageOptions(
  labels: RecordDialog4Labels,
): readonly PropertyOption[] {
  return createVocabularyOptions(
    ['none', 'qualified', 'customer', 'inactive'],
    recordDialog4StageAppearance,
    {
      customer: labels.stageCustomer,
      inactive: labels.stageInactive,
      none: labels.stageNone,
      qualified: labels.stageQualified,
    },
  )
}

export function createRecordDialog4DocumentTypeOptions(
  labels: RecordDialog4Labels,
): readonly PropertyOption[] {
  return [
    { label: labels.documentTypeCpf, value: 'cpf' },
    { label: labels.documentTypeCnpj, value: 'cnpj' },
  ]
}

export const defaultRecordDialog4TagOptions: readonly PropertyOption<RecordDialog4Tag>[] =
  [
    { label: 'Decisor', value: 'decision-maker' },
    { label: 'Indicação', value: 'referral' },
    { label: 'Evento', value: 'event' },
    { label: 'Newsletter', value: 'newsletter' },
    { label: 'VIP', value: 'vip' },
  ]
