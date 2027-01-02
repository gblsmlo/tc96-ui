import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  campaignBudgetPeriodOptions,
  campaignDestinationOptions,
  campaignFieldLabels,
} from '../record-properties/campaign-options'

const empty = emptyValueLabels.display

export const campaignMetricsRecordGroupSchema = defineRecordGroup({
  display: 'metrics',
  labels: { empty: 'No numbers yet', loading: 'Loading numbers' },
  metrics: [
    { icon: 'client', id: 'leads', label: 'Leads received' },
    { icon: 'contract', id: 'contracts', label: 'Signed contracts' },
    { icon: 'phase', id: 'conversion', label: 'Conversion' },
    { icon: 'amount', id: 'spend', label: 'Amount spent' },
    { icon: 'amount', id: 'costPerLead', label: 'Cost per lead' },
    {
      icon: 'amount',
      id: 'costPerContract',
      label: 'Cost per signed contract',
    },
  ],
  title: 'Numbers',
})

export const campaignDetailsRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      id: 'code',
      kind: 'text',
      label: campaignFieldLabels.code,
      placeholder: empty(campaignFieldLabels.code),
      readOnly: true,
    },
    {
      copyable: true,
      id: 'providerId',
      kind: 'text',
      label: campaignFieldLabels.providerId,
      placeholder: 'Not informed',
    },
  ],
  labels: { loading: 'Loading details' },
  title: 'Details',
})

export const campaignBudgetRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      allowEmpty: true,
      id: 'budgetPeriod',
      kind: 'select',
      label: campaignFieldLabels.type,
      options: campaignBudgetPeriodOptions,
      placeholder: empty(campaignFieldLabels.budget),
    },
    {
      currency: 'BRL',
      id: 'budgetCents',
      kind: 'money',
      label: propertyLabels.amount,
      placeholder: empty(campaignFieldLabels.budget),
    },
  ],
  labels: { loading: 'Loading budget' },
  title: 'Budget',
})

export const campaignDestinationRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'destinationKind',
      kind: 'select',
      label: campaignFieldLabels.type,
      options: campaignDestinationOptions,
      placeholder: empty(campaignFieldLabels.destination),
    },
    {
      copyable: true,
      id: 'destinationUrl',
      kind: 'text',
      label: campaignFieldLabels.destinationUrl,
      placeholder: 'No page address',
    },
    {
      id: 'destinationFormId',
      kind: 'select',
      label: campaignFieldLabels.form,
      placeholder: empty(campaignFieldLabels.form),
    },
  ],
  labels: { empty: 'No destination', loading: 'Loading destination' },
  title: 'Destination',
})
