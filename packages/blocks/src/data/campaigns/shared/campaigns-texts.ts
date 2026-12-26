import type { CampaignObjective } from './types'

export const campaignObjectives: readonly CampaignObjective[] = [
  'awareness',
  'traffic',
  'engagement',
  'leads',
  'app-promotion',
  'sales',
]

export const campaignObjectiveLabels = {
  'app-promotion': 'App promotion',
  awareness: 'Awareness',
  engagement: 'Engagement',
  leads: 'Leads',
  sales: 'Sales',
  traffic: 'Traffic',
} as const satisfies Record<CampaignObjective, string>

/** Replaces each `{name}` of a text with its value. */
export const fillText = (
  text: string,
  values: Readonly<Record<string, string>>,
) => text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)

/** The texts the metric cells read, the same in every campaign block. */
export const campaignMetricTexts = {
  delta: {
    down: {
      favorable: 'Favorable drop of',
      unfavorable: 'Unfavorable drop of',
    },
    flat: 'No change',
    up: {
      favorable: 'Favorable rise of',
      unfavorable: 'Unfavorable rise of',
    },
  },
  newBuyersShare: '{percent} new buyers',
  ofBudget: '{percent} of the budget',
  roasOfTarget: 'ROAS {value}, target {target}',
}
