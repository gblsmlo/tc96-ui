import type {
  AssistantLabels,
  AssistantMessage,
  AssistantSuggestion,
} from '@tc96/patterns/chat/assistant/core'
import type { FlowShortcutsPopover } from '@tc96/patterns/flow/canvas/components/flow-shortcuts-popover'
import type { FlowCanvas } from '@tc96/patterns/flow/canvas/composition/flow-canvas/flow-canvas'
import type {
  FlowConnection,
  FlowRunSummary,
  FlowStep,
  FlowStepType,
} from '@tc96/patterns/flow/canvas/core'
import type { FlowInspector } from '@tc96/patterns/flow/inspector/composition/flow-inspector/flow-inspector'
import type {
  FlowLogEntry,
  FlowStepStats,
} from '@tc96/patterns/flow/inspector/core'
import type {
  FlowRunCardLabels,
  FlowStepLibraryLabels,
  FlowStepPickerLabels,
} from '@tc96/patterns/flow/step-library/core'
import type { FlowStepPicker } from '@tc96/patterns/flow/step-library/composition/step-picker/step-picker'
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

export interface FlowOwner {
  /** Avatar image of the owner. */
  avatarUrl?: string
  /** Stable id stored in `FlowStepValues.ownerId`. */
  id: string
  /** Display name shown in the Owner select. */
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
  /** Id of the step the new one comes after: the selected step on a library click, or the source of the branch, the edge or the create form. */
  after?: string
  /** Connection to split when the step is inserted on an edge. */
  connection?: FlowConnection
  /** Canvas position where the type was dropped. */
  position?: FlowPosition
  /** Values submitted by the create form. */
  values?: FlowStepValues
}

/** A request for a new step: the place on the screen and in the flow. */
export interface FlowStepInsertion {
  /** Element or point the step picker opens beside. */
  anchor: ComponentProps<typeof FlowStepPicker>['anchor']
  /** Starts a new path instead of splitting the only one that leaves the step. */
  branch?: boolean
  /** Connection to split. */
  connection?: FlowConnection
  /** The request came from the canvas controls. */
  fromControls?: boolean
  /** Position of a step with no connection. */
  position?: FlowPosition
  /** Id of the step the new one comes after. */
  stepId?: string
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
  /** Called with `false` when the user closes the assistant. */
  onOpenChange: (open: boolean) => void
  /** Called when a suggestion chip is chosen. */
  onSuggestion?: (suggestion: AssistantSuggestion) => void
  /** Whether the assistant is open; the app opens it from its own button. */
  open: boolean
  /** Suggestion chips shown before the first message. */
  suggestions?: readonly AssistantSuggestion[]
  /** Shows the typing indicator. */
  typing?: boolean
}

export interface FlowPageLabels {
  add: string
  addStep: string
  assistantPlaceholder: string
  cancel: string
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
  /** Where the step picker adds, after a step and on one of its paths. */
  insertAfter: (name: string, path?: string) => string
  /** Where the step picker adds when the step has no connection. */
  insertFree: string
  lock: string
  newStep: string
  next: string
  notAdded: string
  organizeTree: string
  redo: string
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
  /** Partial labels passed to `FlowStepPicker`. */
  picker?: Partial<FlowStepPickerLabels>
  /** Partial labels passed to `FlowRunCard`. */
  runCard?: Partial<FlowRunCardLabels>
  /** Partial labels passed to the shortcuts popover. */
  shortcuts?: ComponentProps<typeof FlowShortcutsPopover>['labels']
}

export interface FlowEditorProps {
  /** The AI assistant card over the canvas. */
  assistant?: FlowAssistantConfig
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
  /** Called when the user connects two steps on the canvas. */
  onConnect?: (connection: FlowConnectInput) => void
  /** Called with the whole list when connections change. */
  onConnectionsChange?: (connections: FlowConnection[]) => void
  /** Called by the run action of the empty Logs tab. */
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
  /** Options of the Owner select of the step form. */
  owners?: readonly FlowOwner[]
  /** Last run summary shown in the library card; computed from `steps` when omitted. */
  run?: FlowRunSummary
  /** Id of the selected step; the app owns the selection. */
  selectedStepId?: string | null
  /** Per-step counters of the inspector Status tab, keyed by step id. */
  stepStats?: Readonly<Record<string, FlowStepStats>>
  /** Library of step types the user can add. */
  stepTypes: readonly FlowStepType[]
  /** Nodes of the graph. */
  steps: readonly FlowStep[]
}
