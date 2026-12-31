import type { PatternTexts } from './types'
import { defaultActionBarTexts } from '../action-bar/lib/texts'
import { defaultShellLabels } from '../app-shell/core'
import { defaultCalendarViewLabels } from '../calendar-view/lib/calendar-labels'
import { assistantDefaultTexts } from '../chat/assistant/core'
import { defaultChecklistLabels } from '../checklist/lib/labels'
import { defaultCollectionToolbarTexts } from '../collection-toolbar/lib/texts'
import { defaultDataGridTexts } from '../data-grid/lib/texts'
import { defaultAggregationLabels } from '../data-table/data-table-aggregation'
import {
  defaultFlowCanvasLabels,
  defaultFlowShortcutsLabels,
} from '../flow/canvas/lib/labels'
import { defaultFlowInspectorLabels } from '../flow/inspector/lib/labels'
import { defaultFlowStepDockLabels } from '../flow/step-dock/core'
import {
  defaultFlowRunCardLabels,
  defaultFlowStepLibraryLabels,
  defaultFlowStepPickerLabels,
} from '../flow/step-library/core'
import { defaultKanbanTexts } from '../kanban/lib/texts'
import {
  defaultCollectionLayoutTexts,
  defaultDragTexts,
} from '../layout-shared/lib/texts'
import { defaultNavbarLabels } from '../navbar/core'
import {
  defaultPropertyAriaLabels,
  defaultPropertyLabels,
  defaultPropertyPlaceholders,
} from '../properties/shared/property-labels'
import { defaultRecordDialogTexts } from '../record-dialog/lib/texts'
import { defaultRecordGroupViewLabels } from '../record-group/lib/view'
import { defaultRecordPreviewViewLabels } from '../record-preview/lib/view'
import { defaultRecordPropertiesLabels } from '../record-properties/lib/labels'
import { defaultRichTextEditorTexts } from '../rich-text-editor/texts'
import { defaultWidgetTexts } from '../widgets/lib/texts'

/** The English texts every pattern falls back to, gathered for a language to be compared with. No component imports this module: each one reads its own texts. */
export const defaultPatternTexts: PatternTexts = {
  actionBar: defaultActionBarTexts,
  assistant: assistantDefaultTexts,
  calendarView: defaultCalendarViewLabels,
  checklist: defaultChecklistLabels,
  collectionToolbar: defaultCollectionToolbarTexts,
  dataGrid: defaultDataGridTexts,
  dataTable: defaultAggregationLabels,
  drag: defaultDragTexts,
  flowCanvas: defaultFlowCanvasLabels,
  flowInspector: defaultFlowInspectorLabels,
  flowRunCard: defaultFlowRunCardLabels,
  flowShortcuts: defaultFlowShortcutsLabels,
  flowStepDock: defaultFlowStepDockLabels,
  flowStepLibrary: defaultFlowStepLibraryLabels,
  flowStepPicker: defaultFlowStepPickerLabels,
  kanban: defaultKanbanTexts,
  layouts: defaultCollectionLayoutTexts,
  navbar: defaultNavbarLabels,
  properties: defaultPropertyLabels,
  propertyNames: defaultPropertyAriaLabels,
  propertyPlaceholders: defaultPropertyPlaceholders,
  recordDialog: defaultRecordDialogTexts,
  recordGroup: defaultRecordGroupViewLabels,
  recordPreview: defaultRecordPreviewViewLabels,
  recordProperties: defaultRecordPropertiesLabels,
  richTextEditor: defaultRichTextEditorTexts,
  shell: defaultShellLabels,
  widgets: defaultWidgetTexts,
}
