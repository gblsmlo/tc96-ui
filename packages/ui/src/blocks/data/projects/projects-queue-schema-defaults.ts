import { resolveProjectsQueueLabels } from './projects-queue-labels'
import {
  createProjectsQueueViewSettings,
  type ProjectsQueueViewSettingsOffer,
} from './projects-queue-schema-ui'
import type { ProjectsQueueLabelsOverride } from './types'

/** What a consumer offers in its own ProjectsQueue Configurações menu; every field falls back to the block default. */
export type ProjectsQueueViewSettingsOptions = Partial<
  Omit<ProjectsQueueViewSettingsOffer, 'labels'>
> & {
  /** Texts of the block, as passed to its `labels`; the keys left out keep the block default. */
  labels?: ProjectsQueueLabelsOverride
}

/**
 * Builds the Configurações menu of `ProjectsQueue` for a consumer's
 * `schema-ui.ts`: only what differs from the block default is passed, and the
 * result is data to hand to `viewSettingsSchema`.
 */
export function defineProjectsQueueViewSettings({
  labels,
  ...offer
}: Readonly<ProjectsQueueViewSettingsOptions> = {}) {
  return createProjectsQueueViewSettings({
    columns: ['status', 'assignee', 'priority', 'project'],
    showSubtasksToggle: true,
    ...offer,
    labels: resolveProjectsQueueLabels(labels),
  })
}

/**
 * The default Configurações menu of `ProjectsQueue`, with the default texts,
 * the Mostrar subtarefas switch and every hideable column.
 */
export const projectsQueueViewSettingsSchema = defineProjectsQueueViewSettings()
