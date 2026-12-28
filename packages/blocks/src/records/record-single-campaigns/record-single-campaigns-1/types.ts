import type { RecordGroupBadgeValue } from '@tc96/patterns/record-group/core'
import type { ReactNode } from 'react'
import type {
  RecordSingleLabels,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCampaigns1Schemas } from './schema-ui'

/** One ad set, with what its row says beside the name. */
export interface RecordSingleCampaigns1AdSet {
  badge?: Omit<RecordGroupBadgeValue, 'text'>
  /** The `section` its ads carry in `groups.ads`. */
  id: string
  name: string
  /** Muted text, such as the budget or the period of the set. */
  text?: string
}

export interface RecordSingleCampaigns1Labels extends RecordSingleLabels {
  /** Shown inside an ad set that has no ads. */
  emptyAdSet: string
}

/** Props of `RecordSingleCampaigns1`. */
export interface RecordSingleCampaigns1Props extends RecordSingleProps<
  RecordSingleCampaigns1Schemas,
  RecordSingleCampaigns1Labels
> {
  /** The ad sets of the campaign, in order; the ads come in `groups.ads`, each with the id of its set in `section`. */
  adSets?: readonly RecordSingleCampaigns1AdSet[]
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCampaigns1Schemas>
  /** First in the sidebar: what the campaign brought and what it cost, such as `CampaignWidget1`. */
  summary?: ReactNode
}
