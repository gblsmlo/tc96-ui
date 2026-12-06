import { ViewSwitcher } from '@tc96/ui/patterns/view-switcher/components'
import { useMemo } from 'react'
import { defaultGridLocale } from './format'
import { createGridViewSwitcher } from './grid-view-switcher-schema-ui'
import type { GridView, GridViewLabels } from './types'

export interface GridViewSwitcherProps {
  /** Id of the selected view. */
  activeViewId?: string
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: GridViewLabels
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
  /** Called with the new view when the user changes it. */
  onViewChange?: (viewId: string) => void
  /** Called when the user creates a view. */
  onViewCreate?: () => void
  /** Views the view switcher offers. */
  views: readonly GridView[]
}

/** View switcher of a data grid block: the base views with their counts and the saved views. Built on the view switcher schema in `grid-view-switcher-schema-ui.ts`. */
export function GridViewSwitcher({
  activeViewId,
  labels,
  locale = defaultGridLocale,
  onViewChange,
  onViewCreate,
  views,
}: Readonly<GridViewSwitcherProps>) {
  const schema = useMemo(() => createGridViewSwitcher(labels), [labels])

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
