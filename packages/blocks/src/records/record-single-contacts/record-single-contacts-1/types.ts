import type {
  RecordSingleAlert,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleContacts1Schemas } from './schema-ui'

/** Props of `RecordSingleContacts1`. */
export interface RecordSingleContacts1Props extends RecordSingleProps<RecordSingleContacts1Schemas> {
  /** A warning in the title of the money, which stays on screen while it is closed. */
  alerts?: { readonly money?: RecordSingleAlert }
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts1Schemas>
}
