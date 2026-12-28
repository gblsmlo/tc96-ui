import type { ReactNode } from 'react'
import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCampaigns1Schemas } from './schema-ui'

/** Props of `RecordSingleCampaigns1`. */
export interface RecordSingleCampaigns1Props extends RecordSingleProps<RecordSingleCampaigns1Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCampaigns1Schemas>
  /** First in the sidebar: what the campaign brought and what it cost, such as `CampaignWidget1`. */
  summary?: ReactNode
}
