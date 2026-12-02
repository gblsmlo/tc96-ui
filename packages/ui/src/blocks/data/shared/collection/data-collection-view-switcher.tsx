import {
  ArrowsClockwiseIcon,
  CopyIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { MenuItem, MenuSeparator } from '@tc96/ui/menu'
import {
  ViewSwitcherCreate,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
  ViewSwitcherSearch,
} from '@tc96/ui/patterns/view-switcher/components/view-switcher'
import { PopoverClose } from '@tc96/ui/popover'
import { Separator } from '@tc96/ui/separator'
import { type ReactNode, useState } from 'react'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionSavedViewLabels,
} from './labels'
import type {
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
} from './types'

const savedViewSearchFrom = 6

export interface DataCollectionViewSwitcherProps<TView extends string> {
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<TView, number>>
  /** Icon of each view by id. */
  icons?: Partial<Record<TView, ReactNode>>
  /** Accessible name of the element. */
  label: string
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
  /** Marks the selected view as modified from its saved state. */
  modified?: boolean
  /** Called when the user chooses to create a saved view; the action shows only when set. */
  onSavedViewCreate?: () => void
  /** Called when the user chooses to delete a saved view; the action shows only when set. */
  onSavedViewDelete?: (savedViewId: string) => void
  /** Called when the user chooses to duplicate a saved view; the action shows only when set. */
  onSavedViewDuplicate?: (savedViewId: string) => void
  /** Called when the user chooses to rename a saved view; the action shows only when set. */
  onSavedViewRename?: (savedViewId: string) => void
  /** Called when the user chooses to select a saved view; the action shows only when set. */
  onSavedViewSelect?: (savedViewId: string) => void
  /** Called when the user chooses to update a saved view; the action shows only when set. */
  onSavedViewUpdate?: () => void
  /** Called with the new view when the user changes it. */
  onViewChange: (view: TView) => void
  /** Called with the view id when the user duplicates a view. */
  onViewDuplicate?: (view: TView) => void
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** Texts of the saved view menu. */
  savedViewLabels?: Partial<DataCollectionSavedViewLabels>
  /** Saved views listed after the base views. */
  savedViews?: readonly DataCollectionSavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** The selected view. The block keeps it locally when absent. */
  view: TView
  /** Names the counted item, such as `contatos`, in the view counts. */
  viewCountName?: (label: string, count: number) => string
  /** Label of each view by id. */
  viewLabels: Record<TView, string>
  /** Views the view switcher offers. */
  views: readonly TView[]
}

/** View switcher of a data collection: the base views with their counts, then the saved views with create, update, rename, duplicate and delete. Composes the view switcher pattern; it never applies a saved view. */
export function DataCollectionViewSwitcher<TView extends string>({
  counts,
  icons,
  label,
  locale = defaultDataCollectionLocale,
  modified = false,
  onSavedViewCreate,
  onSavedViewDelete,
  onSavedViewDuplicate,
  onSavedViewRename,
  onSavedViewSelect,
  onSavedViewUpdate,
  onViewChange,
  onViewDuplicate,
  savedViewId,
  savedViewLabels,
  savedViews,
  savedViewsLoading = false,
  savedViewsPending = false,
  view,
  viewCountName,
  viewLabels,
  views,
}: Readonly<DataCollectionViewSwitcherProps<TView>>) {
  const [query, setQuery] = useState('')
  const labels = { ...defaultDataCollectionSavedViewLabels, ...savedViewLabels }
  const activeSavedView = savedViews?.find((item) => item.id === savedViewId)
  const activeLabel = activeSavedView?.label ?? viewLabels[view]
  const needle = query.trim().toLocaleLowerCase(locale)
  const visibleSavedViews = savedViews?.filter((item) =>
    item.label.toLocaleLowerCase(locale).includes(needle),
  )
  const showSavedViews = Boolean(savedViews?.length) || savedViewsLoading
  const showUpdate = Boolean(activeSavedView && modified && onSavedViewUpdate)

  return (
    <ViewSwitcherMenu
      icon={activeSavedView ? activeSavedView.icon : icons?.[view]}
      label={modified ? labels.modified(activeLabel) : activeLabel}
    >
      {(savedViews?.length ?? 0) >= savedViewSearchFrom ? (
        <ViewSwitcherSearch
          label={labels.search}
          onValueChange={setQuery}
          placeholder={labels.searchPlaceholder}
          value={query}
        />
      ) : null}
      <ViewSwitcherItems label={label}>
        {views.map((item) => {
          const count = counts?.[item]
          return (
            <ViewSwitcherItem
              aria-label={
                count === undefined || !viewCountName
                  ? undefined
                  : viewCountName(viewLabels[item], count)
              }
              count={count}
              icon={icons?.[item]}
              key={item}
              label={viewLabels[item]}
              onSelect={() => onViewChange(item)}
              options={
                onViewDuplicate ? (
                  <MenuItem onClick={() => onViewDuplicate(item)}>
                    <CopyIcon aria-hidden="true" />
                    {labels.duplicate}
                  </MenuItem>
                ) : undefined
              }
              optionsLabel={labels.options(viewLabels[item])}
              selected={!activeSavedView && item === view}
            />
          )
        })}
      </ViewSwitcherItems>
      {showSavedViews ? (
        <>
          <Separator />
          <ViewSwitcherItems
            label={labels.savedViews}
            loading={savedViewsLoading}
          >
            {visibleSavedViews?.map((item) => (
              <ViewSwitcherItem
                icon={item.icon}
                key={item.id}
                label={item.label}
                onSelect={() => onSavedViewSelect?.(item.id)}
                options={
                  onSavedViewRename ||
                  onSavedViewDuplicate ||
                  onSavedViewDelete ? (
                    <>
                      {onSavedViewRename ? (
                        <MenuItem onClick={() => onSavedViewRename(item.id)}>
                          <PencilSimpleIcon aria-hidden="true" />
                          {labels.rename}
                        </MenuItem>
                      ) : null}
                      {onSavedViewDuplicate ? (
                        <MenuItem
                          disabled={savedViewsPending}
                          onClick={() => onSavedViewDuplicate(item.id)}
                        >
                          <CopyIcon aria-hidden="true" />
                          {labels.duplicate}
                        </MenuItem>
                      ) : null}
                      {onSavedViewDelete ? (
                        <>
                          {onSavedViewRename || onSavedViewDuplicate ? (
                            <MenuSeparator />
                          ) : null}
                          <MenuItem
                            onClick={() => onSavedViewDelete(item.id)}
                            variant="destructive"
                          >
                            <TrashIcon aria-hidden="true" />
                            {labels.delete}
                          </MenuItem>
                        </>
                      ) : null}
                    </>
                  ) : undefined
                }
                optionsLabel={labels.options(item.label)}
                selected={item.id === activeSavedView?.id}
              />
            ))}
          </ViewSwitcherItems>
        </>
      ) : null}
      {showUpdate || onSavedViewCreate ? (
        <>
          <Separator />
          {showUpdate && activeSavedView ? (
            <PopoverClose
              data-slot="data-collection-saved-view-update"
              onClick={onSavedViewUpdate}
              render={
                <Button
                  className="w-full justify-start"
                  disabled={savedViewsPending}
                  size="sm"
                  type="button"
                  variant="ghost"
                />
              }
            >
              <ArrowsClockwiseIcon aria-hidden="true" />
              {labels.update(activeSavedView.label)}
            </PopoverClose>
          ) : null}
          {onSavedViewCreate ? (
            <ViewSwitcherCreate
              label={labels.create}
              onClick={onSavedViewCreate}
            />
          ) : null}
        </>
      ) : null}
    </ViewSwitcherMenu>
  )
}
