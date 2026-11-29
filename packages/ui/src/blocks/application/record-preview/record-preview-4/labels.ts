import { enVocabularyLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import { mergeRecordPreviewLabels } from '../shared/merge-labels'
import type {
  RecordPreview4Labels,
  RecordPreview4LabelsOverride,
} from './types'

export const defaultRecordPreview4Labels: RecordPreview4Labels = {
  caseNumberPlaceholder: '0000000-00.0000.0.00.0000',
  close: 'Close details',
  copyId: 'Copy ID',
  copyNumber: 'Copy number',
  expand: 'Open full screen',
  fallbackTitle: 'Lawsuit',
  fields: {
    actionClass: 'Action',
    caseNumber: 'Number',
    claimAmount: 'Claim amount',
    contract: 'Contract',
    court: 'Court',
    createdAt: enVocabularyLabels.property.createdAt,
    defendant: 'Defendant',
    division: 'Division',
    id: 'ID',
    instance: 'Instance',
    justice: 'Justice',
    phase: 'Phase',
    plaintiff: 'Plaintiff',
    responsible: enVocabularyLabels.property.owner,
    smallClaims: 'Small claims',
    subject: 'Subject',
    tags: propertyLabels.tags,
    updatedAt: 'Updated',
    venue: 'Venue',
  },
  groups: {
    lawsuit: 'Lawsuit details',
    properties: enVocabularyLabels.viewSettings.properties,
    record: 'Record',
  },
  noAction: 'No action',
  noAmount: 'No amount',
  noContract: 'No contract',
  noCourt: 'No court',
  noDivision: 'No division',
  noInstance: 'No instance',
  noJustice: 'No justice',
  noNumber: 'No number',
  noPhase: 'No phase',
  noResponsible: 'No owner',
  noSubject: 'No subject',
  noVenue: 'No venue',
  notInformed: 'Not informed',
  select: {},
  status: {
    errorDescription: 'Close the details and try again.',
    errorTitle: 'The lawsuit could not be loaded',
    loading: 'Loading the lawsuit',
    notFoundDescription:
      'It may have been deleted or you may no longer have access.',
    notFoundTitle: 'Lawsuit not found',
    retry: 'Try again',
  },
  tagPicker: {},
  tagsPlaceholder: 'Add a tag',
  text: {},
}

export function resolveRecordPreview4Labels(
  labels?: RecordPreview4LabelsOverride,
): RecordPreview4Labels {
  return mergeRecordPreviewLabels(defaultRecordPreview4Labels, labels, [
    'fields',
    'groups',
    'status',
  ])
}
