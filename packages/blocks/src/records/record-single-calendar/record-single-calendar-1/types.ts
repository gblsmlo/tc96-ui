import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleCalendar1Schemas } from './schema-ui'

/** Texts of `RecordSingleCalendar1`, with English defaults. */
export interface RecordSingleCalendar1Labels extends RecordSingleHeadingLabels {
  /** Accessible name of the description when it can be edited. */
  description: string
  /** Shown in the description while it is empty and can be edited. */
  descriptionPlaceholder: string
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleCalendar1`. */
export interface RecordSingleCalendar1Props
  extends
    RecordSingleProps<
      RecordSingleCalendar1Schemas,
      RecordSingleCalendar1Labels
    >,
    Omit<RecordSingleHeadingProps, 'imageUrl'> {
  /** Called with the new description, `null` when it was cleared; without it the description is read-only. */
  onDescriptionChange?: (description: string | null) => void
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleCalendar1Schemas>
}
