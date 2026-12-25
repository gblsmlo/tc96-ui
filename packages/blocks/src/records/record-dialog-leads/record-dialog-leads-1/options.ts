import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { RecordDialogLeads1Labels } from './types'

export function createRecordDialogLeads1StageOptions(
  labels: RecordDialogLeads1Labels,
): readonly PropertyOption[] {
  return [
    { label: labels.stageNew, value: 'new' },
    { label: labels.stageContacted, value: 'contacted' },
    { label: labels.stageQualified, value: 'qualified' },
  ]
}

export function createRecordDialogLeads1SourceOptions(
  labels: RecordDialogLeads1Labels,
): readonly PropertyOption[] {
  return [
    { label: labels.sourceReferral, value: 'referral' },
    { label: labels.sourceWebsite, value: 'website' },
    { label: labels.sourceAds, value: 'ads' },
    { label: labels.sourceEvent, value: 'event' },
    { label: labels.sourceOutbound, value: 'outbound' },
  ]
}

export function createRecordDialogLeads1NextActionOptions(
  labels: RecordDialogLeads1Labels,
): readonly PropertyOption[] {
  return [
    { label: labels.nextActionCall, value: 'call' },
    { label: labels.nextActionEmail, value: 'email' },
    { label: labels.nextActionMeeting, value: 'meeting' },
    { label: labels.nextActionProposal, value: 'proposal' },
    { label: labels.nextActionFollowUp, value: 'follow-up' },
  ]
}
