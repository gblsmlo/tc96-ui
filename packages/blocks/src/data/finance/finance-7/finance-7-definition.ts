import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeTerms, financeTexts } from '../shared/finance-labels'
import { financeAccountTypes } from '../shared/finance-options'
import type { AccountBalance, AccountBalanceRow } from './types'

/** What the Archived filter offers besides hiding the archived accounts. */
export const accountBalanceArchivedChoices = ['include', 'only'] as const

/** The account with every boolean the actions read, where an absent one means no, and a type the table can group. */
export const accountBalanceRowOf = (
  account: AccountBalance,
): AccountBalanceRow => ({
  ...account,
  archived: account.archived === true,
  canAdjust: account.canAdjust === true,
  canArchive: account.canArchive === true,
  canEdit: account.canEdit === true,
  canTransfer: account.canTransfer === true,
  type: financeAccountTypes.find((known) => known === account.type) ?? 'other',
})

const columnLabels = {
  balance: financeTerms.balance,
  expected: 'Expected balance',
  institution: 'Institution',
  lastMovement: 'Last movement',
  title: financeTerms.account,
}

export const finance7Definition = defineCollection({
  key: 'finance-account-balances',
  record: {
    type: collectionType<AccountBalanceRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', sort: 'title', size: 300, loading: 'title' },
    { id: 'institution', size: 200, hideable: true },
    { id: 'balance', sort: 'balance', size: 170, icon: 'balance' },
    {
      id: 'expected',
      sort: 'expected',
      size: 190,
      hideable: true,
      icon: 'balance',
    },
    {
      id: 'lastMovement',
      sort: 'lastMovement',
      size: 170,
      hideable: true,
      icon: 'date',
    },
  ],
  sorts: ['title', 'balance', 'expected', 'lastMovement'],
  filters: {
    archived: { options: accountBalanceArchivedChoices, icon: 'archived' },
  },
  groupings: { type: { field: 'type', options: 'types' } },
  actions: {
    edit: { on: 'row', icon: 'edit', when: { canEdit: true } },
    adjust: { on: 'row', icon: 'adjust', when: { canAdjust: true } },
    transfer: { on: 'row', icon: 'transfer', when: { canTransfer: true } },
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
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    groupBy: 'type',
    pageSize: 20,
    sort: { id: 'title', direction: 'asc' },
  },
  labels: {
    columns: columnLabels,
    sorts: {
      balance: columnLabels.balance,
      expected: columnLabels.expected,
      lastMovement: columnLabels.lastMovement,
      title: columnLabels.title,
    },
    filters: { archived: 'Archived' },
    options: {
      archived: { include: 'Include archived', only: 'Archived only' },
    },
    anyValue: { archived: 'Hide archived' },
    groupings: { type: financeTerms.type },
    actions: {
      adjust: 'Adjust balance',
      archive: 'Archive',
      edit: 'Edit',
      transfer: 'Transfer',
      unarchive: 'Unarchive',
    },
  },
  texts: {
    ...financeTexts,
    archived: 'Archived',
    create: 'New account',
    empty: 'No accounts yet.',
    emptyFiltered: 'No accounts match these filters.',
    emptyGroup: 'No accounts of this type.',
    errorTitle: 'Could not load the accounts',
    loading: 'Loading accounts',
    pagination: 'Accounts pagination',
    title: 'Account balances',
    toolbar: 'Account controls',
    totalBalance: 'Balance now',
    totalExpected: 'Expected at month end',
    totals: 'Total of the accounts',
  },
})
