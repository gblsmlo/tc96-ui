import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleLegal2Schemas } from './schema-ui'

/** Texts of `RecordSingleLegal2`, with English defaults. */
export interface RecordSingleLegal2Labels extends RecordSingleHeadingLabels {
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleLegal2`. */
export interface RecordSingleLegal2Props
  extends
    RecordSingleProps<RecordSingleLegal2Schemas, RecordSingleLegal2Labels>,
    Omit<RecordSingleHeadingProps, 'imageUrl'> {
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleLegal2Schemas>
}
