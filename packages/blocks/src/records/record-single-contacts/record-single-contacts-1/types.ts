import type {
  RecordSingleTranslation,
  RecordSingleViewsProps,
} from '../../shared/record-single/types'
import type { RecordSingleContacts1Schemas } from './schema-ui'

/** The pages of a person. */
export type RecordSingleContacts1View =
  'activity' | 'documents' | 'money' | 'overview'

/** Props of `RecordSingleContacts1`. */
export interface RecordSingleContacts1Props extends RecordSingleViewsProps<
  RecordSingleContacts1Schemas,
  RecordSingleContacts1View
> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts1Schemas>
}
