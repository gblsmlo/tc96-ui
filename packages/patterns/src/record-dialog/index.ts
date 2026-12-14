export * from './composition/index'
export type {
  RecordDialogBarShellProps,
  RecordDialogBodyWidth,
  RecordDialogCreateMoreProps,
  RecordDialogFormLayout,
  RecordDialogFormProps,
  RecordDialogHeadlineProps,
  RecordDialogInlineShellProps,
  RecordDialogProps,
  RecordDialogRowShellProps,
  RecordDialogSettlement,
  RecordDialogSize,
} from './core'
export {
  defaultRecordDialogValue,
  defineRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogHeadlineFields,
  type RecordDialogHeadlineValue,
  type RecordDialogProperty,
  type RecordDialogSchema,
  type RecordDialogTextField,
  type RecordDialogTexts,
  type RecordDialogTitleField,
  type RecordDialogValue,
  recordDialogMenuProperties,
  toggleRecordDialogProperty,
  visibleRecordDialogProperties,
} from './core'
export { type RecordDraft, useRecordDraft } from './hooks/use-record-draft'
