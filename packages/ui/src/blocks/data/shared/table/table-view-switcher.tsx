import {
  ViewSwitcherCreate,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
  ViewSwitcherSearch,
} from '@tc96/ui/patterns/view-switcher/components/view-switcher'
import { Separator } from '@tc96/ui/separator'
import { useState } from 'react'
import { defaultTableLocale } from './format'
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

/** View switcher of a data table block: the base views with their counts and the saved views. Composes the view switcher pattern. */
export function TableViewSwitcher({
  activeViewId,
  labels,
  locale = defaultTableLocale,
  onViewChange,
  onViewCreate,
  views,
}: Readonly<TableViewSwitcherProps>) {
  const [query, setQuery] = useState('')
  const activeView = views.find((view) => view.id === activeViewId)
  const needle = query.trim().toLocaleLowerCase(locale)
  const visibleViews = views.filter((view) =>
    view.label.toLocaleLowerCase(locale).includes(needle),
  )

  return (
    <ViewSwitcherMenu label={activeView?.label ?? labels.viewSelect}>
      <ViewSwitcherSearch
        label={labels.viewSearch}
        onValueChange={setQuery}
        placeholder={labels.viewSearchPlaceholder}
        value={query}
      />
      {visibleViews.length ? (
        <ViewSwitcherItems label={labels.views}>
          {visibleViews.map((view) => (
            <ViewSwitcherItem
              key={view.id}
              label={view.label}
              onSelect={() => onViewChange?.(view.id)}
              selected={view.id === activeViewId}
            />
          ))}
        </ViewSwitcherItems>
      ) : (
        <p className="px-2 py-1.5 text-muted-foreground text-sm">
          {labels.viewsEmpty}
        </p>
      )}
      {onViewCreate ? (
        <>
          <Separator />
          <ViewSwitcherCreate
            label={labels.viewCreate}
            onClick={onViewCreate}
          />
        </>
      ) : null}
    </ViewSwitcherMenu>
  )
}
