import type { ReactNode } from 'react'
import type { FlowStepType } from '../../canvas/core'
import type { FlowStepGroup } from '../../step-library/core'
import type { FlowStepDockLabels } from '../core'

/** Props of `FlowStepDock`. */
export interface FlowStepDockProps {
  /** Class names for the bar. */
  className?: string
  /** Disables every group. */
  disabled?: boolean
  /** Icons by group label; without one the group shows the icon of its first step type. */
  groupIcons?: Record<string, ReactNode>
  /** Step types grouped by label, in display order; each group is a trigger of the bar. */
  groups: readonly FlowStepGroup[]
  /** Icons by step type id. */
  icons?: Record<string, ReactNode>
  /** Overrides of the default texts. */
  labels?: Partial<FlowStepDockLabels>
  /** Called with the step type the user clicked, to be placed on the canvas; a drag goes to the canvas by itself. */
  onPick: (type: FlowStepType) => void
}
