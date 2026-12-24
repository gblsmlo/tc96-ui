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
  defineRecordDialog,
  extendRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogExtended,
  type RecordDialogExtension,
  type RecordDialogGroup,
  type RecordDialogHeadlineFields,
  type RecordDialogHeadlineValue,
  type RecordDialogMoneyTitleField,
  type RecordDialogProperty,
  type RecordDialogPropertyPatch,
  type RecordDialogSchema,
  type RecordDialogTextField,
  type RecordDialogTexts,
  type RecordDialogTitleField,
  type RecordDialogValue,
} from './core'
export { type RecordDraft, useRecordDraft } from './hooks/use-record-draft'
