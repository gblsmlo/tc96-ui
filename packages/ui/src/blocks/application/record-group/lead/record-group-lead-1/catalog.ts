import {
  createPriorityOptions,
  enVocabularyLabels,
  type PriorityLevel,
} from '@tc96/ui/lib/vocabulary'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'

export type RecordGroupLead1Interest = 'banking' | 'family' | 'labor'

export type RecordGroupLead1Urgency = Extract<
  PriorityLevel,
  'high' | 'low' | 'medium'
>

export interface RecordGroupLead1Catalog {
  interest: readonly PropertyOption[]
  urgency: readonly PropertyOption[]
}

export interface RecordGroupLead1CatalogLabels {
  interest: Record<RecordGroupLead1Interest, string>
  urgency: Record<RecordGroupLead1Urgency, string>
}

export const defaultRecordGroupLead1CatalogLabels: RecordGroupLead1CatalogLabels =
  {
    interest: {
      banking: 'Banking review',
      family: 'Family',
      labor: 'Labor',
    },
    urgency: enVocabularyLabels.priority,
  }

const interestOrder: readonly RecordGroupLead1Interest[] = [
  'banking',
  'labor',
  'family',
]

const urgencyOrder: readonly RecordGroupLead1Urgency[] = [
  'high',
  'medium',
  'low',
]

export function createRecordGroupLead1Catalog(
  labels?: {
    readonly [TKey in keyof RecordGroupLead1CatalogLabels]?: Partial<
      RecordGroupLead1CatalogLabels[TKey]
    >
  },
): RecordGroupLead1Catalog {
  const base = defaultRecordGroupLead1CatalogLabels
  const interest = { ...base.interest, ...labels?.interest }
  const urgency = { ...base.urgency, ...labels?.urgency }

  return {
    interest: interestOrder.map((value) => ({
      label: interest[value],
      value,
    })),
    urgency: createPriorityOptions(urgencyOrder, urgency),
  }
}

export const defaultRecordGroupLead1Catalog = createRecordGroupLead1Catalog()
