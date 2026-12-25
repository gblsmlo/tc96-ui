import type { PopoverPopupProps } from '@tc96/primitives/popover'
import type { ReactNode } from 'react'
import type { FlowRunSummary, FlowStepType } from '../../canvas/core'
import type {
  FlowRunCardLabels,
  FlowStepGroup,
  FlowStepLibraryLabels,
  FlowStepLibraryLayout,
  FlowStepPickerLabels,
} from '../core'

/** Props of `FlowStepLibrary`. */
export interface FlowStepLibraryProps {
  /** Footer content, usually a `FlowRunCard`. */
  children?: ReactNode
  /** Class names for the panel. */
  className?: string
  /** Shows icons only; names stay on the buttons and groups for assistive technology. */
  collapsed?: boolean
  /** Disables every item. */
  disabled?: boolean
  /** Step types grouped by label, in display order. */
  groups: readonly FlowStepGroup[]
  /** Icons by step type id. */
  icons?: Record<string, ReactNode>
  /** Overrides of the default texts. */
  labels?: Partial<FlowStepLibraryLabels>
  /** How the pieces are shown; without it the panel starts as a grid and keeps the choice itself. */
  layout?: FlowStepLibraryLayout
  /** Shows skeletons instead of the groups and marks the panel as busy. */
  loading?: boolean
  /** Called with the step type when an item is clicked or activated by keyboard. */
  onAdd: (type: FlowStepType) => void
  /** Called when the user switches between grid and list. */
  onLayoutChange?: (layout: FlowStepLibraryLayout) => void
}

/** Props of `FlowStepLibraryGroup`. */
export interface FlowStepLibraryGroupProps {
  /** Shows icons only. */
  collapsed?: boolean
  /** Disables the interaction. */
  disabled?: boolean
  /** Group to render: its label and step types. */
  group: FlowStepGroup
  /** Icons by step type id. */
  icons?: Record<string, ReactNode>
  /** How the pieces are shown. */
  layout?: FlowStepLibraryLayout
  /** Called with the step type when it is added. */
  onAdd: (type: FlowStepType) => void
}

/** Props of `FlowStepLibraryItem`. */
export interface FlowStepLibraryItemProps {
  /** Shows icons only. */
  collapsed?: boolean
  /** Disables the interaction. */
  disabled?: boolean
  /** Icon of the step type. */
  icon?: ReactNode
  /** Shows the piece as a tile or as a row. */
  layout?: FlowStepLibraryLayout
  /** Called with the step type when it is added. */
  onAdd: (type: FlowStepType) => void
  /** Step type the item adds and writes to `dataTransfer` on drag. */
  type: FlowStepType
}

/** Props of `FlowStepPicker`. */
export interface FlowStepPickerProps {
  /** Alignment of the popup against the anchor. */
  align?: PopoverPopupProps['align']
  /** Element or virtual element the popup opens beside. */
  anchor: PopoverPopupProps['anchor']
  /** Step types grouped by label, in display order. */
  groups: readonly FlowStepGroup[]
  /** Icons by step type id. */
  icons?: Record<string, ReactNode>
  /** Overrides of the default texts. */
  labels?: Partial<FlowStepPickerLabels>
  /** Called when the popup asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Called with the chosen step type; the consumer closes the popup. */
  onPick: (type: FlowStepType) => void
  /** Whether the popup is open. */
  open: boolean
  /** Where the step will go, in words, under the search. */
  place?: ReactNode
  /** Side of the anchor the popup opens on. */
  side?: PopoverPopupProps['side']
}

/** Props of `FlowRunCard`. */
export interface FlowRunCardProps {
  /** Class names for the root. */
  className?: string
  /** Icon to show. */
  icon?: ReactNode
  /** Overrides of the default texts. */
  labels?: Partial<FlowRunCardLabels>
  /** Summary of the last run. */
  run: FlowRunSummary
}
