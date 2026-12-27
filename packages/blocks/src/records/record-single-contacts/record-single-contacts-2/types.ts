import type {
  RecordSingleTranslation,
  RecordSingleViewsProps,
} from '../../shared/record-single/types'
import type { RecordSingleContacts2Schemas } from './schema-ui'

/** The pages of a company. */
export type RecordSingleContacts2View =
  'activity' | 'documents' | 'money' | 'overview'

/** Props of `RecordSingleContacts2`. */
export interface RecordSingleContacts2Props extends RecordSingleViewsProps<
  RecordSingleContacts2Schemas,
  RecordSingleContacts2View
> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts2Schemas>
}
