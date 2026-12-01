import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import { type RecordGroupTone, recordGroupStatusTones } from '../../shared/tone'

export type RecordGroupDocuments2Status = 'draft' | 'published'

export type RecordGroupDocuments2Objective =
  | 'new-appointments'
  | 'practice-area'
  | 'referrals'

export type RecordGroupDocuments2Target =
  | 'booked-appointment'
  | 'whatsapp-conversation'

export interface RecordGroupDocuments2StatusMeta {
  label: string
  tone: RecordGroupTone
}

export interface RecordGroupDocuments2Catalog {
  objective: readonly PropertyOption[]
  status: Readonly<
    Record<RecordGroupDocuments2Status, RecordGroupDocuments2StatusMeta>
  >
  target: readonly PropertyOption[]
}

export interface RecordGroupDocuments2CatalogLabels {
  objective: Record<RecordGroupDocuments2Objective, string>
  status: Record<RecordGroupDocuments2Status, string>
  target: Record<RecordGroupDocuments2Target, string>
}

export const defaultRecordGroupDocuments2CatalogLabels: RecordGroupDocuments2CatalogLabels =
  {
    objective: {
      'new-appointments': 'Generate new appointments',
      'practice-area': 'Promote the practice area',
      referrals: 'Strengthen referrals',
    },
    status: {
      draft: enVocabularyLabels.state.draft,
      published: enVocabularyLabels.state.published,
    },
    target: {
      'booked-appointment': 'Booked appointment',
      'whatsapp-conversation': 'WhatsApp conversation',
    },
  }

const objectiveOrder: readonly RecordGroupDocuments2Objective[] = [
  'new-appointments',
  'practice-area',
  'referrals',
]

const targetOrder: readonly RecordGroupDocuments2Target[] = [
  'booked-appointment',
  'whatsapp-conversation',
]

export function createRecordGroupDocuments2Catalog(
  labels?: {
    readonly [TKey in keyof RecordGroupDocuments2CatalogLabels]?: Partial<
      RecordGroupDocuments2CatalogLabels[TKey]
    >
  },
): RecordGroupDocuments2Catalog {
  const base = defaultRecordGroupDocuments2CatalogLabels
  const objective = { ...base.objective, ...labels?.objective }
  const status = { ...base.status, ...labels?.status }
  const target = { ...base.target, ...labels?.target }

  return {
    objective: objectiveOrder.map((value) => ({
      label: objective[value],
      value,
    })),
    status: {
      draft: { label: status.draft, tone: recordGroupStatusTones.draft },
      published: {
        label: status.published,
        tone: recordGroupStatusTones.published,
      },
    },
    target: targetOrder.map((value) => ({ label: target[value], value })),
  }
}

export const defaultRecordGroupDocuments2Catalog =
  createRecordGroupDocuments2Catalog()
