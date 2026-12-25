import type { FlowRunStatus, FlowStepType } from '../canvas/core'

/** A labeled group of step types. */
export interface FlowStepGroup {
  label: string
  types: FlowStepType[]
}

/** How the pieces are shown: tiles in two columns, or one row each with the description. */
export type FlowStepLibraryLayout = 'grid' | 'list'

/** Texts of `FlowStepLibrary`. */
export interface FlowStepLibraryLabels {
  title: string
  empty: string
  filter: string
  filterAll: string
  filterClear: string
  filterGroup: string
  layout: string
  layoutGrid: string
  layoutList: string
}

/** Texts of `FlowStepPicker`. */
export interface FlowStepPickerLabels {
  title: string
  search: string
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
  filter: 'Filter steps',
  filterAll: 'All groups',
  filterClear: 'Clear filters',
  filterGroup: 'Group',
  layout: 'Display',
  layoutGrid: 'Grid',
  layoutList: 'List',
  title: 'Steps',
}

/** Default English texts of `FlowStepPicker`. */
export const defaultFlowStepPickerLabels: FlowStepPickerLabels = {
  empty: 'No step matches the search',
  search: 'Search steps',
  title: 'Choose a step',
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

const searchable = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** Whether the label, the description or the group of a step type has the query, ignoring case and accents. */
export function matchesStepType(type: FlowStepType, query: string): boolean {
  return searchable(
    `${type.label} ${type.description ?? ''} ${type.group}`,
  ).includes(searchable(query.trim()))
}
