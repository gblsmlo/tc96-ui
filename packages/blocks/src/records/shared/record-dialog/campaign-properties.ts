import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  campaignBudgetPeriodOptions,
  campaignFieldLabels,
  campaignStatusOptions,
} from '../record-properties/campaign-options'

const choose = emptyValueLabels.placeholder

export const campaignUrlPattern = '^https?://\\S+$'

export const campaignStatusProperty = {
  id: 'status',
  kind: 'select',
  label: campaignFieldLabels.status,
  options: campaignStatusOptions,
  placeholder: choose(campaignFieldLabels.status),
  required: true,
} as const

export const campaignProviderIdProperty = {
  id: 'providerId',
  kind: 'text',
  label: campaignFieldLabels.providerId,
  placeholder: 'Add the ID',
} as const

export const campaignEndProperty = {
  allowClear: true,
  calendarDay: true,
  id: 'endAt',
  kind: 'date',
  label: campaignFieldLabels.end,
  placeholder: 'No end',
} as const

export const campaignBudgetProperties = [
  {
    allowEmpty: true,
    id: 'budgetPeriod',
    kind: 'select',
    label: campaignFieldLabels.budget,
    options: campaignBudgetPeriodOptions,
    placeholder: emptyValueLabels.display(campaignFieldLabels.budget),
  },
  {
    currency: 'BRL',
    id: 'budgetCents',
    kind: 'money',
    label: propertyLabels.amount,
    min: 1,
    required: true,
    visibleWhen: { filled: true, property: 'budgetPeriod' },
  },
] as const
