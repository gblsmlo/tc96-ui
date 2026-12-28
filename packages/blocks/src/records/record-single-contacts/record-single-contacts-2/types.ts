import type { ReactNode } from 'react'
import type {
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleContacts2Schemas } from './schema-ui'

/** Props of `RecordSingleContacts2`. */
export interface RecordSingleContacts2Props extends RecordSingleProps<RecordSingleContacts2Schemas> {
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts2Schemas>
  /** First in the sidebar: the relationship with the company, with the interactions, the closed contracts and what was billed, such as `CrmWidget8`. */
  summary?: ReactNode
}
