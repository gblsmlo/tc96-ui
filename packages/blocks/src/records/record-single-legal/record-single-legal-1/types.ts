import type {
  RecordSingleLabels,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleLegal1Schemas } from './schema-ui'

/** What a publication becomes. */
export type RecordSingleLegal1Decision =
  'deadline' | 'hearing' | 'history' | 'task'

/** A publication of the court gazette, open for reading. */
export interface RecordSingleLegal1Publication {
  /** Whether something was decided about it, which leaves only the button that closes the dialog. */
  decided?: boolean
  /** Where it was published. */
  division?: string
  /** The id of its entry in the activity. */
  id: string
  /** The day it was published, as `YYYY-MM-DD`. */
  publishedAt: string
  /** The whole text, with its line breaks. */
  text: string
  /** What it asks for. */
  title: string
}

/** The texts of `RecordSingleLegal1`, with English defaults. */
export interface RecordSingleLegal1Labels extends RecordSingleLabels {
  /** Text of the button that leaves the open publication with no decision. */
  cancelPublication: string
  /** Name of the button that closes the open publication, and its text when nothing is left to decide. */
  closePublication: string
  /** Text of the command of each decision: all in the menu of the entry, `deadline` in the dialog too. */
  decisions: Readonly<Record<RecordSingleLegal1Decision, string>>
  /** Name of the kind of record, before the title of the dialog. */
  publication: string
}

/** Props of `RecordSingleLegal1`. */
export interface RecordSingleLegal1Props extends RecordSingleProps<
  RecordSingleLegal1Schemas,
  RecordSingleLegal1Labels
> {
  /** Called when the dialog of the publication asks to close, after a decision included; clear `publication` in it. */
  onPublicationClose?: () => void
  /** Called when the user says what a publication becomes, in the menu of its entry, or creates its deadline in the dialog; without it there are no decisions. */
  onPublicationDecide?: (
    id: string,
    decision: RecordSingleLegal1Decision,
  ) => void
  /** The publication open in the dialog, such as the one of the row chosen in `onAttentionSelect`. */
  publication?: RecordSingleLegal1Publication
  /** Whether the text of the publication is still loading, which opens the dialog with placeholders. */
  publicationPending?: boolean
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleLegal1Schemas>
}
