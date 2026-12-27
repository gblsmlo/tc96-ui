import type {
  RecordSingleTranslation,
  RecordSingleViewsProps,
} from '../../shared/record-single/types'
import type { RecordSingleLeads1Schemas } from './schema-ui'

/** The pages of a lead. */
export type RecordSingleLeads1View =
  'activity' | 'agenda' | 'documents' | 'overview'

/** Props of `RecordSingleLeads1`. */
export interface RecordSingleLeads1Props extends RecordSingleViewsProps<
  RecordSingleLeads1Schemas,
  RecordSingleLeads1View
> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleLeads1Schemas>
}
