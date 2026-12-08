import { StarIcon } from '@phosphor-icons/react'
import {
  useViewSwitcherState,
  ViewSwitcher,
  type ViewSwitcherActionDetails,
  type ViewSwitcherIconMap,
  type ViewSwitcherSchemaView,
} from '@tc96/ui/patterns'
import { useMemo, useState } from 'react'
import type { ViewSwitcherControls } from './view-switcher-controls.ts'
import { type SavedView, savedViews, ViewIcon } from './view-switcher-data.tsx'
import {
  createContactsViewSwitcherSchema,
  fixedAndSavedViewSwitcherSchema,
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
  const [currentViews, setCurrentViews] = useState<SavedView[]>([...views])
  const [favoriteIds, setFavoriteIds] = useState<string[]>([
    ...initialFavoriteIds,
  ])
  const canDelete = currentViews.length > 1
  const schema = useMemo(
    () => createContactsViewSwitcherSchema({ canDelete, search }),
    [canDelete, search],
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

  const selection = useViewSwitcherState(
    schema,
    initialSelectedId ?? views[0]?.id ?? null,
    { favorites: favoriteViews, views: otherViews },
  )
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

  const runAction = (id: string, { action }: ViewSwitcherActionDetails) => {
    if (action === 'duplicate') duplicateView(id)
    if (action === 'delete') deleteView(id)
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
      onAction={options ? runAction : undefined}
      onCreate={create ? () => addView('Nova view') : undefined}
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

const initialSavedViews: readonly ViewSwitcherSchemaView[] = [
  { id: 'queue', label: 'Minha fila' },
  { id: 'overdue', label: 'Aguardando retorno' },
]

export function FixedAndSavedLayout() {
  const [saved, setSaved] = useState<ViewSwitcherSchemaView[]>([
    ...initialSavedViews,
  ])
  const [modified, setModified] = useState(true)
  const selection = useViewSwitcherState(
    fixedAndSavedViewSwitcherSchema,
    'queue',
    { saved },
  )

  const select = (next: string) => {
    selection.onValueChange(next)
    setModified(false)
  }

  const addView = (label: string) => {
    const id = crypto.randomUUID()
    setSaved((current) => [...current, { id, label }])
    select(id)
  }

  const runAction = (id: string, { action }: ViewSwitcherActionDetails) => {
    const source = saved.find((view) => view.id === id)
    if (!source) return
    if (action === 'rename') {
      setSaved((current) =>
        current.map((view) =>
          view.id === id
            ? { ...view, label: `${view.label} (renomeada)` }
            : view,
        ),
      )
    }
    if (action === 'duplicate') addView(`${source.label} (cópia)`)
    if (action === 'delete') {
      setSaved((current) => current.filter((view) => view.id !== id))
      if (selection.value === id) select('all')
    }
    if (action === 'update') setModified(false)
  }

  return (
    <ViewSwitcher
      modified={modified}
      onAction={runAction}
      onCreate={() => addView('Nova view')}
      onValueChange={select}
      schema={fixedAndSavedViewSwitcherSchema}
      value={selection.value}
      views={{ saved }}
    />
  )
}
