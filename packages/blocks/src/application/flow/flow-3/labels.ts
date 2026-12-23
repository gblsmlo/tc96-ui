import type { Flow3Labels } from './types'

export const defaultFlow3Labels: Flow3Labels = {
  approvalDescription: 'This step is waiting for a decision to continue.',
  approvalsTitle: 'Waiting for approval',
  approve: 'Approve',
  approveStep: (name) => `Approve ${name}`,
  canvas: 'Run steps',
  emptyDescription: 'The steps appear here as soon as the run starts.',
  emptyTitle: 'No steps in the run',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the run',
  loading: 'Loading run',
  noApprovals: 'No pending approvals.',
  reject: 'Reject',
  rejectStep: (name) => `Reject ${name}`,
  replay: 'Run again',
  retry: 'Try again',
  statuses: {
    failed: 'Failed',
    pending: 'Pending',
    running: 'Running',
    succeeded: 'Completed',
    'waiting-approval': 'Waiting for approval',
  },
  summary: (completed, total) => `${completed} of ${total} steps completed`,
  summaryTitle: 'Run summary',
  title: 'Pipeline run',
}
