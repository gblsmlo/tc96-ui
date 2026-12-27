import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleLeads1Schemas } from './schema-ui'

/** Props of `RecordSingleLeads1`. */
export interface RecordSingleLeads1Props extends RecordSingleProps<RecordSingleLeads1Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleLeads1Schemas>
}
