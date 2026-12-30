import {
  type DomainState,
  propertyLabels,
  type StatusCategory,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'

type Appearance = {
  readonly kind: 'status'
  readonly value: StatusCategory
}

const appearance = (value: StatusCategory): Appearance => ({
  kind: 'status',
  value,
})

const stateOption = <const V extends DomainState>(
  value: V,
  category: StatusCategory,
) => ({ appearance: appearance(category), label: stateLabels[value], value })

const active = stateOption('active', 'in-progress')

const archived = {
  appearance: appearance('canceled'),
  label: 'Archived',
  value: 'archived',
} as const

export const campaignStatusOptions = [
  stateOption('draft', 'backlog'),
  active,
  { appearance: appearance('todo'), label: 'Paused', value: 'paused' },
  { appearance: appearance('done'), label: 'Ended', value: 'ended' },
  archived,
] as const

export const leadFormStatusOptions = [active, archived] as const

export const campaignPlatformOptions = [
  { label: 'Meta', value: 'meta' },
  { label: 'Google Ads', value: 'google_ads' },
  { label: 'TikTok', value: 'tiktok' },
  { label: 'Other', value: 'other' },
] as const

export const campaignObjectiveOptions = [
  { label: 'Awareness', value: 'awareness' },
  { label: 'Traffic', value: 'traffic' },
  { label: 'Engagement', value: 'engagement' },
  { label: 'Leads', value: 'leads' },
  { label: 'Sales', value: 'sales' },
  { label: 'App promotion', value: 'app_promotion' },
] as const

export const campaignBudgetPeriodOptions = [
  { label: 'Daily', value: 'daily' },
  { label: 'Total', value: 'lifetime' },
] as const

export const campaignDestinationOptions = [
  { label: 'Landing page', value: 'landing_page' },
  { label: 'Form', value: 'lead_form' },
] as const

export const leadFormKindOptions = [
  { label: 'Own form', value: 'own_form' },
  { label: 'External site', value: 'external_site' },
  { label: 'Native platform form', value: 'native_form' },
] as const

export const campaignFieldLabels = {
  adSet: 'Ad set',
  budget: 'Budget',
  code: 'Code',
  destination: 'Destination',
  destinationUrl: 'Page address',
  end: propertyLabels.end,
  form: 'Form',
  objective: 'Objective',
  platform: 'Platform',
  providerId: 'Platform ID',
  start: propertyLabels.start,
  status: propertyLabels.status,
  type: propertyLabels.type,
} as const
