import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const recordDialogContacts1Schema = defineRecordDialog({
  key: 'contacts',
  headline: {
    title: {
      label: 'Name',
      placeholder: 'Contact name',
      required: true,
    },
    description: {
      label: 'Description',
      placeholder: 'Add description...',
    },
  },
  properties: [
    {
      icon: 'phone',
      id: 'phones',
      kind: 'phone',
      label: 'Phone',
      multiple: true,
      placeholder: 'Phone',
    },
    {
      icon: 'email',
      id: 'emails',
      kind: 'email',
      label: 'Email',
      multiple: true,
      placeholder: 'Email',
    },
    {
      icon: 'type',
      id: 'documentType',
      kind: 'select',
      label: 'Document type',
      options: [
        { label: 'CPF', value: 'cpf' },
        { label: 'CNPJ', value: 'cnpj' },
      ],
      placeholder: 'Document type',
    },
    {
      id: 'document',
      kind: 'text',
      label: 'Document',
      placeholder: 'Document',
    },
    {
      icon: 'status',
      id: 'stage',
      kind: 'select',
      label: propertyLabels.stage,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: 'No stage',
          value: 'none',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: 'Qualified',
          value: 'qualified',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: 'Customer',
          value: 'customer',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: 'Inactive',
          value: 'inactive',
        },
      ],
    },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      options: [
        { label: 'Decision maker', value: 'decision-maker' },
        { label: 'Referral', value: 'referral' },
        { label: 'Event', value: 'event' },
        { label: 'Newsletter', value: 'newsletter' },
        { label: 'VIP', value: 'vip' },
      ],
      placeholder: 'Add a tag',
    },
    {
      icon: 'account',
      id: 'company',
      kind: 'select',
      label: 'Company',
      placeholder: 'Company',
      searchable: true,
    },
    {
      icon: 'person',
      id: 'role',
      kind: 'select',
      label: 'Job title',
      placeholder: 'Job title',
      searchable: true,
    },
  ],
  defaults: ['phones', 'emails', 'documentType', 'document'],
  createMore: true,
  texts: {
    titleAncestor: 'Contacts',
    cancel: 'Cancel',
    close: 'Close',
    createMore: 'Create more',
    moreProperties: 'More properties',
    saveFailed: 'Could not save.',
    submit: 'Create contact',
    submitting: 'Creating',
    title: 'New contact',
    titleRequired: 'Give the contact a name.',
  },
})

export type RecordDialogContacts1Schema = typeof recordDialogContacts1Schema
