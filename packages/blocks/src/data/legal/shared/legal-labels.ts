export const legalTerms = {
  amount: 'Amount',
  client: 'Client',
  contract: 'Contract',
  dueDate: 'Due date',
  lawsuit: 'Lawsuit',
  matter: 'Matter',
  noLawsuit: 'No lawsuit',
  owner: 'Owner',
  phase: 'Phase',
  situation: 'Status',
  status: 'Status',
  tags: 'Tags',
  type: 'Type',
  unassigned: 'No owner',
} as const

export const legalStatusLabels = {
  clients: {
    active: 'Active',
    defaulting: 'Defaulting',
    inactive: 'Inactive',
    prospect: 'Prospect',
  },
  contracts: {
    draft: 'Draft',
    expired: 'Expired',
    review: 'In review',
    signed: 'Signed',
  },
  deadlines: {
    cancelled: 'Canceled',
    done: 'Done',
    drafting: 'Drafting',
    filed: 'Filed',
    missed: 'Lost',
    no_action: 'No action',
    open: 'Open',
    proposed: 'Proposed',
  },
  fees: { active: 'Active', closed: 'Closed' },
  monitoring: { active: 'Active', failed: 'Failed', off: 'Off' },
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
