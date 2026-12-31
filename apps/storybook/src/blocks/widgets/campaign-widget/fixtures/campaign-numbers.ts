import type { WidgetProps } from '@tc96/patterns'

export const campaign = {
  contracts: 9,
  conversion: 0.107,
  costPerContract: 172.22,
  costPerLead: 18.45,
  leads: 84,
  spend: 1550,
}

export const campaignControls = {
  include: ['variant', 'pending', 'error'] satisfies (keyof WidgetProps)[],
}
