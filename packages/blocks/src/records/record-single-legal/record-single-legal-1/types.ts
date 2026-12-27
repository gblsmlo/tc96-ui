import type { RecordGroupBadgeValue } from '@tc96/patterns/record-group/core'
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
  /** Where it was published. */
  division?: string
  /** The id of its entry in the activity. */
  id: string
  /** The day it was published, as `YYYY-MM-DD`. */
  publishedAt: string
  /** What was decided about it, or that nothing was. */
  status: RecordGroupBadgeValue
  /** The whole text, one item per paragraph. */
  text: readonly string[]
  /** What it asks for. */
  title: string
}

/** The texts of `RecordSingleLegal1`, with English defaults. */
export interface RecordSingleLegal1Labels extends RecordSingleLabels {
  /** Text of the button that closes the open publication. */
  closePublication: string
  /** Text of the command of a publication with no decision. */
  decide: string
  /** Title of the group with the decisions. */
  decision: string
  /** Text of the button of each decision. */
  decisions: Readonly<Record<RecordSingleLegal1Decision, string>>
  /** Title of the group with the text of the publication. */
  publicationText: string
  /** Text of the command that opens a publication. */
  read: string
  /** Text of that command while its publication is open. */
  reading: string
}

/** Props of `RecordSingleLegal1`. */
export interface RecordSingleLegal1Props extends RecordSingleProps<
  RecordSingleLegal1Schemas,
  RecordSingleLegal1Labels
> {
  /** Called by the button that closes the open publication; without it the button is not rendered. */
  onPublicationClose?: () => void
  /** Called when the user says what the open publication becomes. */
  onPublicationDecide?: (
    id: string,
    decision: RecordSingleLegal1Decision,
  ) => void
  /** Called with the publication the user wants to read; without it no publication opens. */
  onPublicationOpen?: (id: string) => void
  /** The publication open at the top of the sidebar. */
  publication?: RecordSingleLegal1Publication
  /** Whether the text of the publication is still loading. */
  publicationPending?: boolean
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleLegal1Schemas>
}
