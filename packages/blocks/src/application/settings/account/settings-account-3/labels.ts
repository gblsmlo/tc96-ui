import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount3Labels } from './types'

export const defaultSettingsAccount3Labels: SettingsAccount3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the invoices',
  loading: 'Loading invoices',
  columnActions: 'Actions',
  columnAmount: 'Amount',
  columnDate: 'Date',
  columnStatus: propertyLabels.status,
  description: 'Billing history of the subscription.',
  download: (date) => `Download invoice from ${date}`,
  emptyDescription: 'Invoices appear here after the first charge.',
  emptyTitle: 'No invoices yet',
  statuses: { failed: 'Failed', paid: 'Paid', pending: 'Pending' },
  title: 'Invoices',
}
