import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleContract1Schemas } from './schema-ui'

/** Texts of `RecordSingleContract1`, with English defaults. */
export interface RecordSingleContract1Labels extends RecordSingleHeadingLabels {
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleContract1`. */
export interface RecordSingleContract1Props
  extends
    Omit<
      RecordSingleProps<
        RecordSingleContract1Schemas,
        RecordSingleContract1Labels
      >,
      'description'
    >,
    Omit<RecordSingleHeadingProps, 'imageUrl'>,
    RecordSingleNotesProps {
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContract1Schemas>
}
