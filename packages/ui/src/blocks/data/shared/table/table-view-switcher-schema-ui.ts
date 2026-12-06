import { defineViewSwitcher } from '@tc96/ui/patterns/view-switcher/components'
import type { TableViewLabels } from './types'

/**
 * The view switcher of a data table block as data: one group whose views come
 * from the block, the search, the empty text and the trigger text. The texts
 * are the block's, so the switcher builds this from its labels.
 */
export function createTableViewSwitcher(labels: Readonly<TableViewLabels>) {
  return defineViewSwitcher({
    groups: [{ id: 'views', label: labels.views }],
    labels: {
      create: labels.viewCreate,
      empty: labels.viewsEmpty,
      trigger: labels.viewSelect,
    },
    search: {
      label: labels.viewSearch,
      placeholder: labels.viewSearchPlaceholder,
    },
  })
}
