import type { ReactNode } from 'react'
import type {
  RecordSingleHeadingLabels,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { CrmRecordProps } from '../shared/types'
import type { RecordSingleCrm2Schemas } from './schema-ui'

/** Texts of `RecordSingleCrm2`, with English defaults. */
export type RecordSingleCrm2Labels = RecordSingleHeadingLabels

/** Props of `RecordSingleCrm2`. */
export interface RecordSingleCrm2Props extends CrmRecordProps<RecordSingleCrm2Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCrm2Schemas>
  /** First in the sidebar, or before the activity when the page is narrower than 56rem: the state of the account: what is open, what was won and the last contact, with the main command, such as `CrmWidget8`. It is mounted twice, once per place, with one of them hidden, so its state is the app's. */
  summary?: ReactNode
}
