import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { CampaignNumbersLabels } from './types'

export const defaultCampaignNumbersLabels: CampaignNumbersLabels = {
  ...defaultWidgetLoadLabels,
  contracts: 'Contracts',
  conversion: 'Conversion',
  costPerContract: 'Cost per contract',
  costPerLead: 'Cost per lead',
  empty: 'No numbers yet',
  errorTitle: 'Could not load the numbers',
  leads: 'Leads',
  loading: 'Loading numbers',
  spend: 'Amount spent',
  title: 'Numbers',
}
