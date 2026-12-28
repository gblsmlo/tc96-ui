import type { ReactNode } from 'react'
import type {
  RecordSingleHeadingLabels,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { CrmRecordProps } from '../shared/types'
import type { RecordSingleCrm4Schemas } from './schema-ui'

/** Texts of `RecordSingleCrm4`, with English defaults. */
export interface RecordSingleCrm4Labels extends RecordSingleHeadingLabels {
  /** The row that warns that an open opportunity has no next step, and creates one. */
  noNextStep: string
}

/** Props of `RecordSingleCrm4`. */
export interface RecordSingleCrm4Props extends Omit<
  CrmRecordProps<RecordSingleCrm4Schemas, RecordSingleCrm4Labels>,
  'imageUrl'
> {
  /** Called by the row that warns that there is no next step; without it an empty `attention` shows nothing. */
  onNextStepAdd?: () => void
  /** How the opportunity ended; without it the opportunity is open. A lost one shows its loss reason. */
  outcome?: 'lost' | 'won'
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCrm4Schemas>
  /** First in the sidebar, or before the activity when the page is narrower than 56rem: where the opportunity is in the pipeline, with the main command, such as `CrmWidget9`. It is mounted twice, once per place, with one of them hidden, so its state is the app's. */
  summary?: ReactNode
}
