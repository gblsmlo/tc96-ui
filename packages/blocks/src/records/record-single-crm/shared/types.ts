import type { RichTextEditorProps } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type {
  RecordSingleAttentionAction,
  RecordSingleLabels,
  RecordSingleProps,
  RecordSingleSchemas,
} from '../../shared/record-single/types'

/** Texts of the pages of a sale, with English defaults. */
export interface CrmRecordLabels extends RecordSingleLabels {
  /** Accessible name of the menu after the title. */
  moreActions: string
}

/** A command of the menu after the title. */
export interface CrmRecordAction extends RecordSingleAttentionAction {
  /** Draws the command in the color of what cannot be undone. */
  destructive?: boolean
}

/** Who or what the record is, and the commands over the whole record. */
export interface CrmRecordTitleProps {
  /** The photo of the person or the logo of the company; without it the initials of the title show. */
  imageUrl?: string
  /** The commands of the menu after the title, such as archive. */
  moreActions?: readonly CrmRecordAction[]
  /** Called with the chosen command; without it the menu is not rendered. */
  onMoreAction?: (id: string) => void
  /** One line under the title that tells this record from another with the same name. */
  subtitle?: string
}

/** The free text about the record and the texts of its editor, as `RichTextEditor` takes them. */
export type CrmRecordNotesValue = Partial<
  Omit<RichTextEditorProps, 'editor' | 'locale' | 'readOnly'>
>

/** Props of a page of a sale. */
export interface CrmRecordProps<
  S extends RecordSingleSchemas,
  Labels extends CrmRecordLabels = CrmRecordLabels,
>
  extends
    Omit<RecordSingleProps<S, Labels>, 'description'>,
    CrmRecordTitleProps {
  /** The free text about the record, under the properties: `defaultValue` is read once, so the page takes a `key` per record, and `onValueChange` gives the new text; without it the text is read-only. */
  notes?: CrmRecordNotesValue
}
