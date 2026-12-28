import type {
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCrm1Schemas } from './schema-ui'

/** Props of `RecordSingleCrm1`. */
export interface RecordSingleCrm1Props
  extends
    Omit<RecordSingleProps<RecordSingleCrm1Schemas>, 'description'>,
    RecordSingleNotesProps {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCrm1Schemas>
}
