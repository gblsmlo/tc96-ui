import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'

export const recordDialogLeads1Schema = defineRecordDialog({
  key: 'leads',
  headline: {
    title: {
      label: 'Title',
      placeholder: 'Lead title',
      required: true,
    },
    description: {
      label: 'Description',
      placeholder: 'Add description...',
    },
  },
  properties: [
    {
      id: 'stage',
      kind: 'select',
      label: propertyLabels.stage,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Qualified', value: 'qualified' },
      ],
    },
    {
      id: 'source',
      kind: 'select',
      label: 'Source',
      options: [
        { label: 'Referral', value: 'referral' },
        { label: 'Website', value: 'website' },
        { label: 'Ad', value: 'ads' },
        { label: 'Event', value: 'event' },
        { label: 'Outbound', value: 'outbound' },
      ],
      placeholder: 'Add source',
    },
    {
      id: 'ownerId',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: emptyValueLabels.display(propertyLabels.owner),
    },
    {
      id: 'nextAction',
      kind: 'select',
      label: 'Next action',
      options: [
        { label: 'Call', value: 'call' },
        { label: 'Send email', value: 'email' },
        { label: 'Schedule meeting', value: 'meeting' },
        { label: 'Send proposal', value: 'proposal' },
        { label: 'Follow up', value: 'follow-up' },
      ],
      placeholder: 'Add next action',
    },
  ],
  defaults: ['stage', 'source', 'ownerId', 'nextAction'],
  createMore: true,
  texts: {
    titleAncestor: 'Leads',
    cancel: 'Cancel',
    close: 'Close',
    createMore: 'Create more',
    saveFailed: 'Could not save.',
    submit: 'Create lead',
    submitting: 'Creating',
    title: 'New lead',
    titleRequired: 'Give the lead a title.',
  },
})

export type RecordDialogLeads1Schema = typeof recordDialogLeads1Schema
