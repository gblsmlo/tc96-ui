import type {
  AssistantLabels,
  AssistantMessage,
  AssistantSuggestion,
} from '@tc96/ui/patterns/chat/assistant/core'
import type { FlowShortcutsPopover } from '@tc96/ui/patterns/flow/canvas/components/flow-shortcuts-popover'
import type { FlowCanvas } from '@tc96/ui/patterns/flow/canvas/composition/flow-canvas/flow-canvas'
import type {
  FlowConnection,
  FlowRunSummary,
  FlowStep,
  FlowStepType,
} from '@tc96/ui/patterns/flow/canvas/core'
import type { FlowInspector } from '@tc96/ui/patterns/flow/inspector/composition/flow-inspector/flow-inspector'
import type {
  FlowLogEntry,
  FlowStepStats,
} from '@tc96/ui/patterns/flow/inspector/core'
import type {
  FlowRunCardLabels,
  FlowStepLibraryLabels,
} from '@tc96/ui/patterns/flow/step-library/core'
import type { RenderLink } from '@tc96/ui/render-anchor'
import type { ComponentProps, ReactNode } from 'react'

export type {
  FlowConnection,
  FlowRunSummary,
  FlowStep,
  FlowStepType,
  FlowLogEntry,
  FlowStepStats,
  AssistantMessage,
  AssistantSuggestion,
}

export type FlowRenderLink = RenderLink

export interface FlowPosition {
  /** Horizontal position in canvas pixels. */
  x: number
  /** Vertical position in canvas pixels. */
  y: number
}

export interface FlowConnectInput {
  /** Id of the step the new connection leaves. */
  source: string
  /** Id of the source handle, for steps with several outputs. */
  sourceHandle?: string
  /** Id of the step the new connection enters. */
  target: string
}

export interface FlowBreadcrumbItem {
  /** Link target; without it the item renders as plain text. */
  href?: string
  /** Visible text of the item. */
  label: string
}

export interface FlowOwner {
  /** Avatar image of the owner. */
  avatarUrl?: string
  /** Stable id stored in `FlowStepValues.ownerId`. */
  id: string
  /** Display name shown in the Responsável select. */
  name: string
}

export interface FlowStepValues {
  /** Free-text description of the step. */
  description: string
  /** Step name; required by the form. */
  name: string
  /** Id of the chosen `FlowOwner`; used by `Flow1`. */
  ownerId?: string
  /** Label of the incoming connection; used by `Flow2`. */
  path?: string
  /** Id of the `FlowStepType`. */
  type: string
}

export interface FlowStepAddOptions {
  /** Id of the parent step when the new step comes from a branch, the edge "+" or the create form. */
  after?: string
  /** Connection to split when the step is inserted on an edge. */
  connection?: FlowConnection
  /** Canvas position where the type was dropped. */
  position?: FlowPosition
  /** Values submitted by the create form. */
  values?: FlowStepValues
}

export interface FlowAssistantConfig {
  /** Text under the greeting. */
  description?: ReactNode
  /** Heading of the assistant card. */
  greeting?: ReactNode
  /** Conversation shown in the card. */
  messages: readonly AssistantMessage[]
  /** Called by the new-chat action; without it the action is hidden. */
  onNewChat?: () => void
  /** Called with a message id when its retry action is pressed. */
  onRetry?: (messageId: string) => void
  /** Called with the text the user sends. */
  onSend: (text: string) => void
  /** Called when a suggestion chip is chosen. */
  onSuggestion?: (suggestion: AssistantSuggestion) => void
  /** Suggestion chips shown before the first message. */
  suggestions?: readonly AssistantSuggestion[]
  /** Shows the typing indicator. */
  typing?: boolean
}

export interface FlowPageLabels {
  actions: string
  add: string
  addStep: string
  askAi: string
  assistantPlaceholder: string
  breadcrumb: string
  cancel: string
  canvasGroup: string
  clearDialogDescription: string
  clearDialogTitle: string
  clearResults: string
  copyJson: string
  delete: string
  deleteConfirm: string
  deleteDialogDescription: (name: string, connections: number) => string
  deleteDialogTitle: (name: string) => string
  detailDescription: string
  detailId: string
  detailInputs: string
  detailLastRun: string
  detailName: string
  detailNext: string
  detailOwner: string
  detailPath: string
  detailOutputs: string
  detailType: string
  edit: string
  formDescription: string
  formName: string
  formNameRequired: string
  formOwner: string
  formOwnerNone: string
  formPath: string
  formType: string
  lock: string
  newStep: string
  next: string
  notAdded: string
  organizeTree: string
  redo: string
  restoreExample: string
  run: string
  runEmptyAction: string
  save: string
  snapToGrid: string
  stepCount: (count: number) => string
  tidy: string
  undo: string
  viewing: string
  /** Partial labels passed to `FlowCanvas`. */
  canvas?: ComponentProps<typeof FlowCanvas>['labels']
  /** Partial labels passed to the assistant panel. */
  assistant?: Partial<AssistantLabels>
  /** Partial labels passed to `FlowInspector`. */
  inspector?: ComponentProps<typeof FlowInspector>['labels']
  /** Partial labels passed to `FlowStepLibrary`. */
  library?: Partial<FlowStepLibraryLabels>
  /** Partial labels passed to `FlowRunCard`. */
  runCard?: Partial<FlowRunCardLabels>
  /** Partial labels passed to the shortcuts popover. */
  shortcuts?: ComponentProps<typeof FlowShortcutsPopover>['labels']
}

export interface FlowEditorProps {
  /** Mounts the AI assistant card; without it the Pergunte à IA button is not drawn. */
  assistant?: FlowAssistantConfig
  /** Breadcrumb trail of the page header. */
  breadcrumbs?: FlowBreadcrumbItem[]
  /** Extra classes merged into the page root. */
  className?: string
  /** Edges of the graph. */
  connections: readonly FlowConnection[]
  /** Maps a step type id to the node shown in the library and on the canvas. */
  icons?: Record<string, ReactNode>
  /** Overrides any visible text; the nested keys pass partial labels to each pattern. */
  labels?: Partial<FlowPageLabels>
  /** Shows the skeletons and sets `aria-busy`. */
  loading?: boolean
  /** Entries of the inspector Logs tab. */
  logs?: readonly FlowLogEntry[]
  /** Name of the workflow or agent, shown in the header. */
  name: string
  /** Called when the user connects two steps on the canvas. */
  onConnect?: (connection: FlowConnectInput) => void
  /** Called with the whole list when connections change. */
  onConnectionsChange?: (connections: FlowConnection[]) => void
  /** Called by Copiar como JSON; without it the menu item is not rendered. */
  onCopyJson?: () => void
  /** Called by the run action. */
  onRun?: () => void
  /** Called with the step id when a step is selected, or `null` when the selection clears. */
  onSelectedStepChange?: (stepId: string | null) => void
  /** Called when a library item is clicked, a type is dropped on the canvas or the create form is submitted. */
  onStepAdd?: (type: FlowStepType, options?: FlowStepAddOptions) => void
  /** Called with the form values when the edit form is saved. */
  onStepChange?: (stepId: string, values: FlowStepValues) => void
  /** Called after the delete confirmation, which is asked only when the step has connections. */
  onStepDelete?: (stepId: string) => void
  /** Called with the id of the step to duplicate. */
  onStepDuplicate?: (stepId: string) => void
  /** Called with the whole list on every drag tick and after tidying. */
  onStepsChange?: (steps: FlowStep[]) => void
  /** Called once per drag and once per tidy; use it for one undo entry. */
  onStepsChangeEnd?: (steps: FlowStep[]) => void
  /** Options of the Responsável select of the step form. */
  owners?: readonly FlowOwner[]
  /** Builds the element of each breadcrumb link, so the app router link replaces the anchor. */
  renderLink?: FlowRenderLink
  /** Last run summary shown in the library card; computed from `steps` when omitted. */
  run?: FlowRunSummary
  /** Disables the run action and shows a spinner. */
  running?: boolean
  /** Id of the selected step; the app owns the selection. */
  selectedStepId?: string | null
  /** Per-step counters of the inspector Status tab, keyed by step id. */
  stepStats?: Readonly<Record<string, FlowStepStats>>
  /** Library of step types the user can add. */
  stepTypes: readonly FlowStepType[]
  /** Nodes of the graph. */
  steps: readonly FlowStep[]
}
