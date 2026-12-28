import type {
  RecordSingleLabels,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCrm1Schemas } from './schema-ui'

/** Texts of `RecordSingleCrm1`, with English defaults. */
export interface RecordSingleCrm1Labels extends RecordSingleLabels {
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleCrm1`. */
export interface RecordSingleCrm1Props
  extends
    Omit<
      RecordSingleProps<RecordSingleCrm1Schemas, RecordSingleCrm1Labels>,
      'description'
    >,
    RecordSingleNotesProps {
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCrm1Schemas>
}
