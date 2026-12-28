import type { RichTextEditorProps } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type { ReactNode } from 'react'
import type {
  RecordSingleLabels,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleContacts1Schemas } from './schema-ui'

/** The free text about the person and the texts of its editor, as `RichTextEditor` takes them. */
export type RecordSingleContacts1Notes = Partial<
  Omit<RichTextEditorProps, 'editor' | 'locale' | 'readOnly'>
>

/** Texts of `RecordSingleContacts1`, with English defaults. */
export interface RecordSingleContacts1Labels extends RecordSingleLabels {
  /** Accessible name of the link icon after the company, from its name. */
  openCompany: (name: string) => string
  /** Accessible name of the title when it can be edited. */
  title: string
}

/** Props of `RecordSingleContacts1`. */
export interface RecordSingleContacts1Props extends Omit<
  RecordSingleProps<RecordSingleContacts1Schemas, RecordSingleContacts1Labels>,
  'description'
> {
  /** The page of a company, from its option value: a path of the app, opened through `renderLink`, or an `http` address, opened in a new tab. Without it, or without an address, the property has no link icon. */
  companyHref?: (company: string) => string | undefined
  /** The free text about the person: `defaultValue` is read once, so the page takes a `key` per person, and `onValueChange` gives the new text; without it the text is read-only. */
  notes?: RecordSingleContacts1Notes
  /** Called with the new title, never empty; without it the title is read-only. */
  onTitleChange?: (title: string) => void
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleContacts1Schemas>
  /** First in the sidebar: the relationship with the person, with the interactions, the closed contracts and what was billed, such as `CrmWidget8`. */
  summary?: ReactNode
}
