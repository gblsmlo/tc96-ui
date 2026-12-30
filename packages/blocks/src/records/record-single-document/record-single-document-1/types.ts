import type {
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleNotesProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleDocument1Schemas } from './schema-ui'

/** Texts of `RecordSingleDocument1`, with English defaults. */
export interface RecordSingleDocument1Labels extends RecordSingleHeadingLabels {
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleDocument1`. */
export interface RecordSingleDocument1Props
  extends
    Omit<
      RecordSingleProps<
        RecordSingleDocument1Schemas,
        RecordSingleDocument1Labels
      >,
      | 'addableGroups'
      | 'attention'
      | 'description'
      | 'groupOptions'
      | 'groups'
      | 'onAdd'
      | 'onAttentionAction'
      | 'onAttentionSelect'
      | 'onGroupsChange'
      | 'onItemAction'
      | 'onItemCheckedChange'
      | 'onItemOpen'
      | 'renderLink'
    >,
    Omit<RecordSingleHeadingProps, 'imageUrl'>,
    RecordSingleNotesProps {
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleDocument1Schemas>
}
