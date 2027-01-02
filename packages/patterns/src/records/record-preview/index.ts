export * from './composition/index'
export type {
  RecordPreviewBodyProps,
  RecordPreviewContentProps,
  RecordPreviewCoverProps,
  RecordPreviewExpand,
  RecordPreviewGroupProps,
  RecordPreviewGroupsProps,
  RecordPreviewMore,
  RecordPreviewMoreAction,
  RecordPreviewProps,
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
  RecordPreviewViewLabels,
  RecordPreviewViewProps,
} from './core'
export {
  defineRecordPreview,
  type RecordPreviewDefinition,
  type RecordPreviewGroupIdOf,
  type RecordPreviewGroupSection,
  type RecordPreviewGroupsDefinition,
  type RecordPreviewSchema,
  type RecordPreviewSection,
  type RecordPreviewSlotIdOf,
  type RecordPreviewSlotSection,
  type RecordPreviewTabDefinition,
  type RecordPreviewTabIdOf,
  type RecordPreviewTabsDefinition,
  type RecordPreviewValue,
} from './lib/record-preview-schema'
export { defaultRecordPreviewViewLabels } from './lib/view'
