import { StarIcon } from '@phosphor-icons/react'
import {
  useViewSwitcherState,
  ViewSwitcher,
  type ViewSwitcherIconMap,
  type ViewSwitcherSchemaView,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import type { ViewSwitcherControls } from './view-switcher-controls.ts'
import { type SavedView, savedViews, ViewIcon } from './view-switcher-data.tsx'
import {
  contactsViewSwitcherSchema,
  contactsViewSwitcherSchemaWithoutSearch,
} from './view-switcher-schema-ui.ts'

const FavoriteViewIcon = () => (
  <StarIcon aria-hidden="true" className="text-warning" weight="fill" />
)

const icons: ViewSwitcherIconMap = {
  favoriteView: FavoriteViewIcon,
  view: ViewIcon,
}

const peopleCount = (count: number | string) => {
  if (count === 0) return 'nenhuma pessoa'
  if (count === 1) return '1 pessoa'
  return `${count} pessoas`
}

export interface ComposedViewSwitcherProps extends ViewSwitcherControls {
  initialFavoriteIds?: readonly string[]
  initialSelectedId?: string
  narrow?: boolean
  views?: readonly SavedView[]
}

export function ComposedViewSwitcher({
  counts,
  create,
  icon,
  initialFavoriteIds = [],
  initialSelectedId,
  loading,
  narrow = false,
  options,
  search,
  variant,
  views = savedViews,
}: Readonly<ComposedViewSwitcherProps>) {
  const schema = search
    ? contactsViewSwitcherSchema
    : contactsViewSwitcherSchemaWithoutSearch
  const [currentViews, setCurrentViews] = useState<SavedView[]>([...views])
  const [favoriteIds, setFavoriteIds] = useState<string[]>([
    ...initialFavoriteIds,
  ])
  const selection = useViewSwitcherState(
    schema,
    initialSelectedId ?? views[0]?.id ?? null,
  )

  const toSchemaView = (view: SavedView): ViewSwitcherSchemaView => {
    if (favoriteIds.includes(view.id)) {
      return { icon: 'favoriteView', id: view.id, label: view.label }
    }
    return icon
      ? { icon: 'view', id: view.id, label: view.label }
      : { id: view.id, label: view.label }
  }
  const favoriteViews = currentViews
    .filter((view) => favoriteIds.includes(view.id))
    .map(toSchemaView)
  const otherViews = currentViews
    .filter((view) => !favoriteIds.includes(view.id))
    .map(toSchemaView)
  const selectedView = currentViews.find((view) => view.id === selection.value)

  const addView = (label: string) => {
    const id = crypto.randomUUID()
    setCurrentViews((current) => [...current, { id, label }])
    selection.onValueChange(id)
  }

  const duplicateView = (id: string) => {
    const source = currentViews.find((view) => view.id === id)
    if (source) addView(`${source.label} (cópia)`)
  }

  const deleteView = (id: string) => {
    const remaining = currentViews.filter((view) => view.id !== id)
    setCurrentViews(remaining)
    setFavoriteIds((current) => current.filter((item) => item !== id))
    if (selection.value === id) selection.onValueChange(remaining[0]?.id ?? '')
  }

  const switcher = (
    <ViewSwitcher
      counts={
        counts
          ? Object.fromEntries(
              currentViews.flatMap((view) =>
                view.count === undefined ? [] : [[view.id, view.count]],
              ),
            )
          : undefined
      }
      formatCountLabel={(label, count) => `${label}, ${peopleCount(count)}`}
      icons={icons}
      loading={loading ? { views: true } : undefined}
      onCreate={create ? () => addView('Nova view') : undefined}
      onDelete={options && currentViews.length > 1 ? deleteView : undefined}
      onDuplicate={options ? duplicateView : undefined}
      onValueChange={selection.onValueChange}
      schema={schema}
      value={selection.value}
      variant={variant}
      views={
        loading
          ? {
              views: selectedView ? [toSchemaView(selectedView)] : [],
            }
          : { favorites: favoriteViews, views: otherViews }
      }
    />
  )

  return narrow ? <div className="w-48 min-w-0">{switcher}</div> : switcher
}

export const FavoritesAboveLayout = (
  controls: Readonly<ViewSwitcherControls>,
) => (
  <ComposedViewSwitcher
    {...controls}
    initialFavoriteIds={['all', 'overdue']}
    initialSelectedId="all"
  />
)
