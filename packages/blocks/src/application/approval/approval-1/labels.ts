import type { Approval1Labels } from './types'

export const defaultApproval1Labels: Approval1Labels = {
  approve: 'Approve',
  currentStep: 'Current stage',
  emptyDescription: 'Stages appear here when the flow starts.',
  emptyTitle: 'No approval stages',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the stages',
  loading: 'Loading stages',
  reject: 'Reject',
  retry: 'Try again',
  statuses: {
    approved: 'Approved',
    pending: 'Pending',
    rejected: 'Rejected',
  },
  title: 'Approval flow',
}
