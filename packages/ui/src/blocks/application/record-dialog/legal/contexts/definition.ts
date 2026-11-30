import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { LegalRecordDialogCatalogs } from '../options'
import type {
  LegalRecordDialogDataFormId,
  LegalRecordDialogFieldId,
  LegalRecordDialogSectionId,
} from '../types'

export type LegalRecordDialogControl =
  | 'text'
  | 'select'
  | 'creatable'
  | 'person'
  | 'toggle'

export interface LegalRecordDialogRow {
  catalog?: keyof LegalRecordDialogCatalogs
  control: LegalRecordDialogControl
  icon: PhosphorIcon
  id: LegalRecordDialogFieldId
  mask?: 'number'
  needsValidNumber?: boolean
  required?: boolean
  visibleWith?: LegalRecordDialogFieldId
}

export interface LegalRecordDialogSection {
  custom?: 'parties'
  icon: PhosphorIcon
  id: LegalRecordDialogSectionId
  rows: readonly LegalRecordDialogRow[]
}

export interface LegalRecordDialogFormDefinition {
  sections: readonly LegalRecordDialogSection[]
  sources?: boolean
}

export type LegalRecordDialogDefinition = Record<
  LegalRecordDialogDataFormId,
  LegalRecordDialogFormDefinition
>
