import {
  defineViewSwitcher,
  type ViewSwitcherActionName,
} from '@tc96/ui/patterns/view-switcher/components'
import type { DataCollectionSavedViewLabels } from './types'

export const dataCollectionSavedViewPrefix = 'saved:'

export const dataCollectionViewIconName = (view: string) => `view:${view}`

export const dataCollectionSavedViewIconName = (savedViewId: string) =>
  `saved:${savedViewId}`

export interface DataCollectionViewSwitcherActions {
  readonly saved: readonly ViewSwitcherActionName[]
  readonly views: readonly ViewSwitcherActionName[]
}

const labelTemplate = (write: (label: string) => string) => write('{label}')

/**
 * The view switcher of a data collection as data: the fixed views, outside
 * the search, then the saved views, searched from six, each group with the
 * actions the block has handlers for. The views and the modified state reach
 * the switcher through its props. Saved view ids carry
 * `dataCollectionSavedViewPrefix`, so they never clash with a fixed view id.
 */
export function createDataCollectionViewSwitcher(
  label: string,
  labels: Readonly<DataCollectionSavedViewLabels>,
  actions: DataCollectionViewSwitcherActions,
) {
  return defineViewSwitcher({
    groups: [
      { actions: actions.views, id: 'views', label, searchable: false },
      { actions: actions.saved, id: 'saved', label: labels.savedViews },
    ],
    labels: {
      create: labels.create,
      delete: labels.delete,
      duplicate: labels.duplicate,
      modified: labelTemplate(labels.modified),
      options: labelTemplate(labels.options),
      rename: labels.rename,
      update: labelTemplate(labels.update),
    },
    search: {
      label: labels.search,
      minViews: 6,
      placeholder: labels.searchPlaceholder,
    },
  })
}
