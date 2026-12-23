import type { Timeline3Labels } from './types'

export const defaultTimeline3Labels: Timeline3Labels = {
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
