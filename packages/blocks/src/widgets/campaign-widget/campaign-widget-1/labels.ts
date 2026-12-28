import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { CampaignWidget1Labels } from './types'

export const defaultCampaignWidget1Labels: CampaignWidget1Labels = {
  ...defaultWidgetLoadLabels,
  contracts: 'Contracts',
  conversion: 'Conversion',
  costPerContract: 'Cost per signed contract',
  costPerLead: 'Cost per lead',
  empty: 'No numbers yet',
  errorTitle: 'Could not load the numbers',
  leads: 'Leads',
  loading: 'Loading numbers',
  spend: 'Amount spent',
  title: 'Numbers',
}
