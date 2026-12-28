import type { ReactNode } from 'react'
import type {
  RecordSingleLabels,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleContacts2Schemas } from './schema-ui'

/** Texts of `RecordSingleContacts2`, with English defaults. */
export interface RecordSingleContacts2Labels extends RecordSingleLabels {
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleContacts2`. */
export interface RecordSingleContacts2Props
  extends
    Omit<
      RecordSingleProps<
        RecordSingleContacts2Schemas,
        RecordSingleContacts2Labels
      >,
      'description'
    >,
    RecordSingleNotesProps {
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts2Schemas>
  /** First in the sidebar: the relationship with the company, with the interactions, the closed contracts and what was billed, such as `CrmWidget8`. */
  summary?: ReactNode
}
