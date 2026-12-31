import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeInvoiceStates } from '../shared/finance-invoices'
import {
  financeInvoiceStateLabels,
  financeTerms,
  financeTexts,
} from '../shared/finance-labels'
import type { CreditCard, CreditCardRow } from './types'

/** What the Archived filter offers besides hiding the archived cards. */
export const creditCardArchivedChoices = ['include', 'only'] as const

/** The card with every boolean the actions read, where an absent one means no. */
export const creditCardRowOf = (card: CreditCard): CreditCardRow => ({
  ...card,
  archived: card.archived === true,
  canArchive: card.canArchive === true,
  canEdit: card.canEdit === true,
  canPay: card.canPay === true,
})

const columnLabels = {
  available: 'Limit left',
  closes: 'Closes on',
  due: financeTerms.due,
  holder: 'Holder',
  invoice: 'Invoice',
  invoiceState: 'Invoice status',
  title: 'Card',
  usage: 'Limit in use',
}

export const finance8Definition = defineCollection({
  key: 'finance-credit-cards',
  record: {
    type: collectionType<CreditCardRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: {
    gallery: {
      columns: 4,
      loading: {
        action: true,
        density: 'compact',
        descriptionLines: 4,
        eyebrow: false,
        footerSeparator: false,
      },
    },
    datatable: true,
  },
  columns: [
    { id: 'title', sort: 'title', size: 280, loading: 'title' },
    {
      id: 'holder',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'usage', sort: 'usage', size: 340, hideable: true, icon: 'limit' },
    {
      id: 'available',
      sort: 'available',
      size: 150,
      hideable: true,
      icon: 'amount',
    },
    { id: 'invoice', size: 150, hideable: true, icon: 'charge' },
    {
      id: 'invoiceState',
      size: 170,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'closes', size: 140, hideable: true, icon: 'date' },
    { id: 'due', sort: 'due', size: 140, hideable: true, icon: 'due' },
  ],
  sorts: ['title', 'usage', 'available', 'due'],
  filters: {
    holder: { options: 'holders', icon: 'person' },
    invoiceState: {
      options: financeInvoiceStates,
      multiple: true,
      icon: 'status',
    },
    archived: { options: creditCardArchivedChoices, icon: 'archived' },
  },
  actions: {
    pay: { on: 'row', icon: 'settle', when: { canPay: true } },
    edit: { on: 'row', icon: 'edit', when: { canEdit: true } },
    archive: {
      on: 'row',
      icon: 'archive',
      when: { archived: false, canArchive: true },
    },
    unarchive: {
      on: 'row',
      icon: 'unarchive',
      when: { archived: true, canArchive: true },
    },
  },
  create: {},
  pagination: true,
  pageSizes: [12, 24, 48],
  savePreference: true,
  defaults: {
    pageSize: 12,
    sort: { id: 'title', direction: 'asc' },
  },
  labels: {
    columns: columnLabels,
    sorts: {
      available: columnLabels.available,
      due: columnLabels.due,
      title: columnLabels.title,
      usage: columnLabels.usage,
    },
    filters: {
      archived: 'Archived',
      holder: columnLabels.holder,
      invoiceState: columnLabels.invoiceState,
    },
    options: {
      archived: { include: 'Include archived', only: 'Archived only' },
      invoiceState: financeInvoiceStateLabels,
    },
    anyValue: { archived: 'Hide archived', holder: 'All' },
    actions: {
      archive: 'Archive',
      edit: 'Edit',
      pay: 'Pay invoice',
      unarchive: 'Unarchive',
    },
  },
  texts: {
    ...financeTexts,
    archived: 'Archived',
    available: '{amount} left',
    cardEnding: '{brand}, ending in {digits}',
    closesOn: 'Closes on {day}',
    create: 'New card',
    dueOn: 'Due on {day}',
    empty: 'No credit cards yet.',
    emptyFiltered: 'No cards match these filters.',
    errorTitle: 'Could not load the cards',
    limitLevels: { near: 'Near the limit', over: 'Over the limit' },
    limitUse: '{used} of {limit}',
    loading: 'Loading cards',
    noHolder: 'No holder',
    openRecord: 'Open the invoice of {label}',
    pagination: 'Cards pagination',
    title: 'Credit cards',
    toolbar: 'Card controls',
  },
})
