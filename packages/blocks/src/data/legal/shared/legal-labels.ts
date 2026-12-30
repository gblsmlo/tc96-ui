import {
  emptyValueLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/core/vocabulary'

export const legalTerms = {
  amount: propertyLabels.amount,
  client: propertyLabels.client,
  contract: propertyLabels.contract,
  dueDate: propertyLabels.dueDate,
  lawsuit: propertyLabels.lawsuit,
  matter: propertyLabels.matter,
  noLawsuit: emptyValueLabels.display(propertyLabels.lawsuit),
  owner: propertyLabels.owner,
  phase: propertyLabels.phase,
  situation: propertyLabels.status,
  status: propertyLabels.status,
  tags: propertyLabels.tags,
  type: propertyLabels.type,
  unassigned: emptyValueLabels.display(propertyLabels.owner),
} as const

export const legalStatusLabels = {
  clients: {
    active: stateLabels.active,
    defaulting: stateLabels.defaulting,
    inactive: stateLabels.inactive,
    prospect: stateLabels.prospect,
  },
  contracts: {
    draft: stateLabels.draft,
    expired: stateLabels.expired,
    review: statusLabels['in-review'],
    signed: stateLabels.signed,
  },
  deadlines: {
    cancelled: statusLabels.canceled,
    done: statusLabels.done,
    drafting: stateLabels.drafting,
    filed: stateLabels.filed,
    missed: stateLabels.lost,
    no_action: stateLabels.noAction,
    open: stateLabels.open,
    proposed: stateLabels.proposed,
  },
  fees: {
    active: stateLabels.active,
    closed: stateLabels.closed,
  },
  monitoring: {
    active: stateLabels.active,
    failed: stateLabels.failed,
    off: stateLabels.off,
  },
} as const

export const legalTexts = {
  archived: 'Archived',
  copyNumber: 'Copy number',
  groupBy: 'Group',
  noGrouping: 'None',
  noValue: '—',
  organizeBy: 'Display',
  savedViews: {
    create: 'Save current view…',
    savedViews: 'My views',
    search: 'Search views',
    searchPlaceholder: 'Search views...',
    update: 'Update “{label}”',
  },
  showAllColumns: 'Show all columns',
  sortBy: 'Sort',
  unassigned: legalTerms.unassigned,
  viewList: 'Views',
  visibleColumns: 'Visible columns',
} as const

export const legalSortLabels = { recent: 'Newest' } as const
