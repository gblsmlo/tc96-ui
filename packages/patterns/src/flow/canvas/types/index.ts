import type { Edge, Node } from '@xyflow/react'
import type { ReactNode } from 'react'
import type {
  FlowConnection,
  FlowDirection,
  FlowRunStatus,
  FlowStep,
  FlowStepAction,
  FlowStepType,
} from '../core'

/** Cursor mode: `select` drags nodes, `pan` moves the view. */
export type FlowCanvasMode = 'select' | 'pan'

/** A position in flow coordinates. */
export interface FlowPosition {
  x: number
  y: number
}

/** Endpoints of a connection the user drew. */
export interface FlowConnectInput {
  source: string
  target: string
  sourceHandle?: string
}

/** Texts of `FlowCanvas`, by default in the language of the `LocaleProvider`, or in English. */
export interface FlowCanvasLabels {
  /** What a screen reader hears on a connection: how to select and remove it. */
  edgeInstructions: string
  /** What a screen reader hears after the arrow keys move a step. */
  stepMoved: (direction: string, x: number, y: number) => string
  /** What a screen reader hears on a step that the arrow keys can move. */
  stepInstructions: string
  /** The same, on a step that does not move. */
  stepLockedInstructions: string
  canvas: string
  stepRoleDescription: string
  statuses: Record<FlowRunStatus, string>
  stepName: (name: string, type: string, status: string) => string
  stepToolbar: (name: string) => string
  stepMenu: (name: string) => string
  actions: Record<FlowStepAction, (name: string) => string>
  menuActions: Record<FlowStepAction, string>
  addAfterLeaf: (name: string) => string
  sourceHandle: (name: string) => string
  targetHandle: (name: string) => string
  edgeAdd: (label?: string) => string
  edgeRemove: (label?: string) => string
  controls: string
  mode: string
  select: string
  pan: string
  zoomOut: string
  zoomIn: string
  zoomLevel: (percent: number) => string
  minimap: string
  place: (name: string) => string
  placeCancel: string
  placeCenter: string
  placeRepeat: string
  emptyTitle: string
  emptyDescription: string
}

/** Props of `FlowCanvas`. */
export interface FlowCanvasProps {
  /** Steps to draw, each with its position. */
  steps: readonly FlowStep[]
  /** Connections between steps. */
  connections: readonly FlowConnection[]
  /** Step types, used to name steps and to resolve dropped ones. */
  stepTypes?: readonly FlowStepType[]
  /** Flow direction; `vertical` also turns on `edgeControls` and `stepMenu` by default. */
  direction?: FlowDirection
  /** Id of the selected step, or `null` for none. */
  selectedStepId?: string | null
  /** Blocks dragging, connecting, dropping and every mutating control. */
  locked?: boolean
  /** Snaps dragged and dropped positions to the grid. */
  snapToGrid?: boolean
  /** Renders no step and marks the canvas as busy. */
  loading?: boolean
  /** Shows the add and remove buttons on each connection. */
  edgeControls?: boolean
  /** Shows the actions menu button on each step. */
  stepMenu?: boolean
  /** Icons by step type id. */
  icons?: Record<string, ReactNode>
  /** Overrides of the default texts. */
  labels?: Partial<FlowCanvasLabels>
  /** Class names for the canvas wrapper. */
  className?: string
  /** `FlowCanvasControls` and `FlowCanvasMinimap`, rendered inside the canvas. */
  children?: ReactNode
  /** Called with the whole list on every drag tick. */
  onStepsChange?: (steps: FlowStep[]) => void
  /** Called with the whole list once, at the end of a drag. */
  onStepsChangeEnd?: (steps: FlowStep[]) => void
  /** Called with the connection list after a connection is removed. */
  onConnectionsChange?: (connections: FlowConnection[]) => void
  /** Called when the user draws a connection; the consumer creates it. */
  onConnect?: (connection: FlowConnectInput) => void
  /** Called once per selection change with the step id, or `null`. */
  onSelect?: (stepId: string | null) => void
  /** Called on a double click on the empty canvas, with the position of a step centered there and the pointer in the window. */
  onPaneDoubleClick?: (position: FlowPosition, pointer: FlowPosition) => void
  /** Step type the user picked and has not placed yet: it follows the pointer, and a click on the canvas or on a connection places it through `onStepDrop`. */
  placing?: FlowStepType | null
  /** Called with `null` when the picked step is placed or given up, by Escape or by the bar. A click with Shift places it and keeps it. */
  onPlacingChange?: (type: FlowStepType | null) => void
  /** Called when a step type is dropped or placed, with the position of a step centered on the pointer and, when it lands on a connection, that connection. */
  onStepDrop?: (
    type: FlowStepType,
    position: FlowPosition,
    connection?: FlowConnection,
  ) => void
  /** Called for toolbar, menu, edge and keyboard actions. */
  onStepAction?: (
    action: FlowStepAction,
    stepId: string,
    connection?: FlowConnection,
  ) => void
}

export interface FlowNodeData extends Record<string, unknown> {
  step: FlowStep
  leaf: boolean
}

export interface FlowEdgeData extends Record<string, unknown> {
  connection: FlowConnection
}

export type FlowNodeType = Node<FlowNodeData, 'step'>
export type FlowEdgeType = Edge<FlowEdgeData, 'step'>

/** Texts of `FlowShortcutsPopover`, by default in the language of the `LocaleProvider`, or in English. */
export interface FlowShortcutsLabels {
  trigger: string
  title: string
  select: string
  pan: string
  zoomIn: string
  zoomOut: string
  fit: string
  actualSize: string
  remove: string
}
