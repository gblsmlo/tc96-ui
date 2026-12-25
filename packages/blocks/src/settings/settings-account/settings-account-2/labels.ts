import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount2Labels } from './types'

export const defaultSettingsAccount2Labels: SettingsAccount2Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the billing',
  loading: 'Loading billing',
  changePlan: 'Change plan',
  perMonth: 'per month',
  planTitle: 'Current plan',
  renewsOn: (date) => `Renews on ${date}`,
  title: 'Billing',
  usage: (used, limit, unit) => `${used} of ${limit}${unit ? ` ${unit}` : ''}`,
  usageTitle: 'Plan usage',
}
