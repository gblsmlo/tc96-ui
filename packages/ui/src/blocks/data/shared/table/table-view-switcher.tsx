import { ViewSwitcher } from '@tc96/ui/patterns/view-switcher/components'
import { useMemo } from 'react'
import { defaultTableLocale } from './format'
import { createTableViewSwitcher } from './table-view-switcher-schema-ui'
import type { TableView, TableViewLabels } from './types'

export interface TableViewSwitcherProps {
  /** Id of the selected view. */
  activeViewId?: string
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: TableViewLabels
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
  /** Called with the new view when the user changes it. */
  onViewChange?: (viewId: string) => void
  /** Called when the user creates a view. */
  onViewCreate?: () => void
  /** Views the view switcher offers. */
  views: readonly TableView[]
}

/** View switcher of a data table block: the base views with their counts and the saved views. Built on the view switcher schema in `table-view-switcher-schema-ui.ts`. */
export function TableViewSwitcher({
  activeViewId,
  labels,
  locale = defaultTableLocale,
  onViewChange,
  onViewCreate,
  views,
}: Readonly<TableViewSwitcherProps>) {
  const schema = useMemo(() => createTableViewSwitcher(labels), [labels])

  return (
    <ViewSwitcher
      locale={locale}
      onCreate={onViewCreate}
      onValueChange={(next) => onViewChange?.(next)}
      schema={schema}
      value={activeViewId ?? null}
      views={{
        views: views.map((view) => ({ id: view.id, label: view.label })),
      }}
    />
  )
}
