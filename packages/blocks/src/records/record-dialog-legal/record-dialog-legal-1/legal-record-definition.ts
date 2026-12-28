import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { RecordDialogLegal1Catalogs } from './options'
import type {
  RecordDialogLegal1DataFormId,
  RecordDialogLegal1FieldId,
  RecordDialogLegal1SectionId,
} from './types'

export type RecordDialogLegal1Control =
  'text' | 'select' | 'creatable' | 'person' | 'toggle'

export interface RecordDialogLegal1Row {
  catalog?: keyof RecordDialogLegal1Catalogs
  control: RecordDialogLegal1Control
  icon: PhosphorIcon
  id: RecordDialogLegal1FieldId
  mask?: 'number'
  needsValidNumber?: boolean
  required?: boolean
  /** When true, the value is part of the line that sums up the section. */
  summary?: boolean
  visibleWith?: RecordDialogLegal1FieldId
}

export interface RecordDialogLegal1Section {
  custom?: 'parties'
  icon: PhosphorIcon
  id: RecordDialogLegal1SectionId
  rows: readonly RecordDialogLegal1Row[]
}

export interface RecordDialogLegal1FormDefinition {
  sections: readonly RecordDialogLegal1Section[]
  sources?: boolean
}

export type RecordDialogLegal1Definition = Record<
  RecordDialogLegal1DataFormId,
  RecordDialogLegal1FormDefinition
>
