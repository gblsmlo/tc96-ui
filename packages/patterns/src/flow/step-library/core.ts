import type { FlowRunStatus, FlowStepType } from '../canvas/core'

/** A labeled group of step types. */
export interface FlowStepGroup {
  label: string
  types: FlowStepType[]
}

/** Texts of `FlowStepLibrary`. */
export interface FlowStepLibraryLabels {
  title: string
  hint: string
  empty: string
}

/** Texts of `FlowRunCard`. */
export interface FlowRunCardLabels {
  statuses: Record<FlowRunStatus, string>
  summary: string
  title: string
}

/** Default English texts of `FlowStepLibrary`. */
export const defaultFlowStepLibraryLabels: FlowStepLibraryLabels = {
  empty: 'No steps available',
  hint: 'Drag a step to the canvas or click to add it',
  title: 'Steps',
}

/** Default English texts of `FlowRunCard`. */
export const defaultFlowRunCardLabels: FlowRunCardLabels = {
  statuses: {
    failed: 'Failed',
    idle: 'Ready',
    'not-run': 'Not run',
    running: 'Running',
    skipped: 'Skipped',
    success: 'Completed',
  },
  summary: '{completed} of {total} steps completed',
  title: 'Last run',
}

/** Groups step types by their `group`, in order of first appearance. */
export function groupStepTypes(
  types: readonly FlowStepType[],
): FlowStepGroup[] {
  const groups = new Map<string, FlowStepType[]>()
  for (const type of types) {
    const bucket = groups.get(type.group)
    if (bucket) bucket.push(type)
    else groups.set(type.group, [type])
  }
  return [...groups].map(([label, grouped]) => ({ label, types: grouped }))
}
