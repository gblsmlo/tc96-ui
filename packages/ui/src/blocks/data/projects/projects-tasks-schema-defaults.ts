import { resolveProjectsTasksLabels } from './projects-tasks-labels'
import {
  projectsTasksGroupBys,
  projectsTasksKanbanGroupBys,
  projectsTasksModes,
} from './projects-tasks-options'
import {
  createProjectsTasksViewSettings,
  type ProjectsTasksViewSettingsOffer,
} from './projects-tasks-schema-ui'
import type { ProjectsTasksLabelsOverride } from './types'

/** What a consumer offers in its own ProjectsTasks Exibição menu; every field falls back to the block default. */
export type ProjectsTasksViewSettingsOptions = Partial<
  Omit<ProjectsTasksViewSettingsOffer, 'labels'>
> & {
  /** Texts of the block, as passed to its `labels`; the keys left out keep the block default. */
  labels?: ProjectsTasksLabelsOverride
}

/**
 * Builds the Exibição menu of `ProjectsTasks` for a consumer's `schema-ui.ts`:
 * only what differs from the block default is passed, and the result is data
 * to hand to `viewSettingsSchema`.
 */
export function defineProjectsTasksViewSettings({
  labels,
  ...offer
}: Readonly<ProjectsTasksViewSettingsOptions> = {}) {
  return createProjectsTasksViewSettings({
    filters: ['status', 'assignee', 'archived', 'tags'],
    groupBys: projectsTasksGroupBys,
    kanbanGroupBys: projectsTasksKanbanGroupBys,
    modes: projectsTasksModes,
    ...offer,
    labels: resolveProjectsTasksLabels(labels),
  })
}

/**
 * The default Exibição menu of `ProjectsTasks`, with the default texts, both
 * layouts, every grouping and every filter.
 */
export const projectsTasksViewSettingsSchema = defineProjectsTasksViewSettings()
