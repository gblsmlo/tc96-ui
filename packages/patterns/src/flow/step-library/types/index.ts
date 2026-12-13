import type { ReactNode } from 'react'
import type { FlowRunSummary, FlowStepType } from '../../canvas/core'
import type {
  FlowRunCardLabels,
  FlowStepGroup,
  FlowStepLibraryLabels,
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
  /** Shows skeletons instead of the groups and marks the panel as busy. */
  loading?: boolean
  /** Called with the step type when an item is clicked or activated by keyboard. */
  onAdd: (type: FlowStepType) => void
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
  /** Called with the step type when it is added. */
  onAdd: (type: FlowStepType) => void
  /** Step type the item adds and writes to `dataTransfer` on drag. */
  type: FlowStepType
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
