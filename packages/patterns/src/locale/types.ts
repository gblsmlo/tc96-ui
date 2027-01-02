import type { LocaleData } from '@tc96/primitives/lib/locale'
import type { ActionBarTexts } from '../action-bar/lib/texts'
import type { ShellLabels } from '../app-shell/core'
import type { CalendarViewLabels } from '../calendar-view/lib/calendar-labels'
import type { AssistantTexts } from '../chat/assistant/core'
import type { ChecklistLabels } from '../checklist/lib/labels'
import type { CollectionToolbarTexts } from '../collection-toolbar/lib/texts'
import type { DataGridTexts } from '../data-grid/lib/texts'
import type { DataTableAggregationLabels } from '../data-table/data-table-aggregation'
import type {
  FlowCanvasLabels,
  FlowShortcutsLabels,
} from '../flow/canvas/types'
import type { FlowInspectorLabels } from '../flow/inspector/types'
import type { FlowStepDockLabels } from '../flow/step-dock/core'
import type {
  FlowRunCardLabels,
  FlowStepLibraryLabels,
  FlowStepPickerLabels,
} from '../flow/step-library/core'
import type { KanbanTexts } from '../kanban/lib/texts'
import type {
  CollectionLayoutTexts,
  DragTexts,
} from '../layout-shared/lib/texts'
import type { NavbarLabels } from '../navbar/core'
import type {
  PropertyAriaLabels,
  PropertyLabels,
  PropertyPlaceholders,
} from '../properties/shared/property-labels'
import type { RecordDialogDefaultTexts } from '../records/record-dialog/lib/texts'
import type { RecordGroupViewLabels } from '../records/record-group/core'
import type { RecordPreviewViewLabels } from '../records/record-preview/core'
import type { RecordPropertiesLabels } from '../records/record-properties/core'
import type { RichTextEditorTexts } from '../rich-text-editor/texts'
import type { WidgetTexts } from '../widgets/lib/texts'

/** Every default text of the patterns. No key is optional, so a language that misses one does not compile. */
export interface PatternTexts {
  actionBar: ActionBarTexts
  assistant: AssistantTexts
  calendarView: CalendarViewLabels
  checklist: ChecklistLabels
  collectionToolbar: CollectionToolbarTexts
  dataGrid: DataGridTexts
  dataTable: DataTableAggregationLabels
  drag: DragTexts
  flowCanvas: FlowCanvasLabels
  flowInspector: FlowInspectorLabels
  flowRunCard: FlowRunCardLabels
  flowShortcuts: FlowShortcutsLabels
  flowStepDock: FlowStepDockLabels
  flowStepLibrary: FlowStepLibraryLabels
  flowStepPicker: FlowStepPickerLabels
  kanban: KanbanTexts
  layouts: CollectionLayoutTexts
  navbar: NavbarLabels
  properties: PropertyLabels
  propertyNames: PropertyAriaLabels
  propertyPlaceholders: PropertyPlaceholders
  recordDialog: RecordDialogDefaultTexts
  recordGroup: Required<RecordGroupViewLabels>
  recordPreview: RecordPreviewViewLabels
  recordProperties: RecordPropertiesLabels
  richTextEditor: RichTextEditorTexts
  shell: ShellLabels
  widgets: WidgetTexts
}

/** One language of the library, as `LocaleProvider` takes it. */
export interface Locale extends LocaleData {
  patterns: PatternTexts
}
