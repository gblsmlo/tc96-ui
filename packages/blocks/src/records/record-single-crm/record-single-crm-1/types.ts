import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCrm1Schemas } from './schema-ui'

/** Props of `RecordSingleCrm1`. */
export interface RecordSingleCrm1Props extends RecordSingleProps<RecordSingleCrm1Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCrm1Schemas>
}
