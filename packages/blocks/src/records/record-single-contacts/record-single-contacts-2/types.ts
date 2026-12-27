import type {
  RecordSingleAlert,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleContacts2Schemas } from './schema-ui'

/** Props of `RecordSingleContacts2`. */
export interface RecordSingleContacts2Props extends RecordSingleProps<RecordSingleContacts2Schemas> {
  /** A warning in the title of the money, which stays on screen while it is closed. */
  alerts?: { readonly money?: RecordSingleAlert }
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts2Schemas>
}
