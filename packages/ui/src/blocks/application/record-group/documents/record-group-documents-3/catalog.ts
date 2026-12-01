import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import { type RecordGroupTone, recordGroupStatusTones } from '../../shared/tone'

export type RecordGroupDocuments3Status = 'overdue' | 'paid' | 'pending'

export interface RecordGroupDocuments3StatusMeta {
  label: string
  tone: RecordGroupTone
}

export interface RecordGroupDocuments3Catalog {
  status: Readonly<
    Record<RecordGroupDocuments3Status, RecordGroupDocuments3StatusMeta>
  >
}

export interface RecordGroupDocuments3CatalogLabels {
  status: Record<RecordGroupDocuments3Status, string>
}

export const defaultRecordGroupDocuments3CatalogLabels: RecordGroupDocuments3CatalogLabels =
  {
    status: {
      overdue: enVocabularyLabels.state.overdue,
      paid: enVocabularyLabels.state.paid,
      pending: 'Upcoming',
    },
  }

export function createRecordGroupDocuments3Catalog(labels?: {
  readonly status?: Partial<RecordGroupDocuments3CatalogLabels['status']>
}): RecordGroupDocuments3Catalog {
  const status = {
    ...defaultRecordGroupDocuments3CatalogLabels.status,
    ...labels?.status,
  }

  return {
    status: {
      overdue: { label: status.overdue, tone: recordGroupStatusTones.overdue },
      paid: { label: status.paid, tone: recordGroupStatusTones.paid },
      pending: { label: status.pending, tone: recordGroupStatusTones.pending },
    },
  }
}

export const defaultRecordGroupDocuments3Catalog =
  createRecordGroupDocuments3Catalog()
