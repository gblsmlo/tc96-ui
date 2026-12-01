import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'

export type RecordGroupFinance1Method = 'boleto' | 'card' | 'pix'

export interface RecordGroupFinance1Catalog {
  method: readonly PropertyOption[]
}

export interface RecordGroupFinance1CatalogLabels {
  method: Record<RecordGroupFinance1Method, string>
}

export const defaultRecordGroupFinance1CatalogLabels: RecordGroupFinance1CatalogLabels =
  {
    method: enVocabularyLabels.paymentMethod,
  }

const methodOrder: readonly RecordGroupFinance1Method[] = [
  'boleto',
  'pix',
  'card',
]

export function createRecordGroupFinance1Catalog(labels?: {
  readonly method?: Partial<RecordGroupFinance1CatalogLabels['method']>
}): RecordGroupFinance1Catalog {
  const method = {
    ...defaultRecordGroupFinance1CatalogLabels.method,
    ...labels?.method,
  }

  return {
    method: methodOrder.map((value) => ({ label: method[value], value })),
  }
}

export const defaultRecordGroupFinance1Catalog =
  createRecordGroupFinance1Catalog()
