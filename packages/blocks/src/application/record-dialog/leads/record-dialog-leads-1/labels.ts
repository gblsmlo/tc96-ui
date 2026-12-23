import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogLeads1Labels } from './types'

export const defaultRecordDialogLeads1Labels: RecordDialogLeads1Labels = {
  addNextAction: 'Add next action',
  addSource: 'Add source',
  cancel: 'Cancel',
  createMore: 'Create more',
  description: 'Description',
  descriptionPlaceholder: 'Add description...',
  nextAction: 'Next action',
  nextActionCall: 'Call',
  nextActionEmail: 'Send email',
  nextActionFollowUp: 'Follow up',
  nextActionMeeting: 'Schedule meeting',
  nextActionProposal: 'Send proposal',
  noOwner: 'No owner',
  owner: propertyLabels.owner,
  saveFailed: 'Could not save.',
  source: 'Source',
  sourceAds: 'Ad',
  sourceEvent: 'Event',
  sourceOutbound: 'Outbound',
  sourceReferral: 'Referral',
  sourceWebsite: 'Website',
  stage: propertyLabels.stage,
  stageContacted: 'Contacted',
  stageNew: 'New',
  stageQualified: 'Qualified',
  submit: 'Create lead',
  submitting: 'Creating',
  title: 'Title',
  titleAncestor: 'Leads',
  titlePlaceholder: 'Lead title',
  titleText: 'New lead',
}

export function resolveRecordDialogLeads1Labels(
  labels: Partial<RecordDialogLeads1Labels> | undefined,
): RecordDialogLeads1Labels {
  return { ...defaultRecordDialogLeads1Labels, ...labels }
}
