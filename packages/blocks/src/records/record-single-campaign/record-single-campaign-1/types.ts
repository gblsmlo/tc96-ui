import type { ReactNode } from 'react'
import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCampaign1Schemas } from './schema-ui'

/** Props of `RecordSingleCampaign1`. */
export interface RecordSingleCampaign1Props extends RecordSingleProps<RecordSingleCampaign1Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCampaign1Schemas>
  /** First in the sidebar: what the campaign brought and what it cost, such as a `Widget` with a `StatList`. */
  summary?: ReactNode
}
