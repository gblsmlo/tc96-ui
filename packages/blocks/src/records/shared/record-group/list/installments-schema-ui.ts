import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

export const installmentsRecordGroupSchema = defineRecordGroup({
  actions: [
    { icon: 'settle', id: 'settle', label: 'Record payment' },
    { icon: 'contact', id: 'contact', label: 'Collect' },
    { icon: 'charge', id: 'issueCharge', label: 'Issue charge' },
    { icon: 'reissue', id: 'reissueCharge', label: 'Reissue charge' },
    { icon: 'email', id: 'receipt', label: 'Send receipt' },
    {
      destructive: true,
      icon: 'refund',
      id: 'reverse',
      label: 'Reverse payment',
    },
  ],
  display: 'list',
  icon: 'installment',
  iconVariant: 'plain',
  labels: {
    empty: 'No installments',
    loading: 'Loading installments',
  },
  title: 'Installments',
})
