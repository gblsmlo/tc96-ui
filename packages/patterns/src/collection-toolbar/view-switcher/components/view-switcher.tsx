'use client'

import {
  ArrowsClockwiseIcon,
  CopyIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  propertyIcons,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'
import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import { PopoverClose } from '@tc96/primitives/popover'
import { Separator } from '@tc96/primitives/separator'
import {
  type ComponentType,
  Fragment,
  type ReactElement,
  type ReactNode,
  useState,
} from 'react'
import {
  type AnyViewSwitcherSchema,
  defaultViewSwitcherValue,
  formatViewSwitcherLabel,
  type ResolvedViewSwitcherGroup,
  resolveViewSwitcherGroups,
  showsViewSwitcherSearch,
  type ViewIdOf,
  type ViewSwitcherActionName,
  type ViewSwitcherIconName,
  type ViewSwitcherRuntimeLoading,
  type ViewSwitcherRuntimeViews,
  type ViewSwitcherSchemaView,
  type ViewSwitcherValue,
} from '../lib/view-switcher-schema'
import {
  ViewSwitcherCreate,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
  ViewSwitcherSearch,
} from './view-switcher-menu'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { defaultCollectionToolbarTexts } from '../../lib/texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

export type ViewSwitcherIcon = ComponentType<{
  'aria-hidden'?: boolean | 'true' | 'false'
}>

export type ViewSwitcherIconMap = Readonly<
  Record<ViewSwitcherIconName, ViewSwitcherIcon>
>

export interface ViewSwitcherChangeDetails {
  /** Id of the group the chosen view sits in. */
  group: string
}

export interface ViewSwitcherActionDetails {
  action: ViewSwitcherActionName
  /** Id of the group the view sits in. */
  group: string
}

export interface ViewSwitcherProps<S extends AnyViewSwitcherSchema> {
  className?: string
  /** By view id; `0` shows, a missing id shows nothing. */
  counts?: Readonly<Partial<Record<ViewIdOf<S>, number | string>>>
  /** Initial selection when the switcher keeps its own; defaults to `defaultViewSwitcherValue`. */
  defaultValue?: ViewSwitcherValue<S>
  /** Names a row that has a count; without it the row is named by its label alone. */
  formatCountLabel?: (label: string, count: number | string) => string
  /** Icons by the names the schema uses, taking precedence over the vocabulary. */
  icons?: ViewSwitcherIconMap
  /** By runtime group id: shows skeleton rows after the group's views. */
  loading?: ViewSwitcherRuntimeLoading<S>
  /** Locale of the search match. Defaults to the tag of the `LocaleProvider`, or `en-US`. */
  locale?: string
  /** The selected view differs from what is saved: the trigger uses `labels.modified` and the update item shows. */
  modified?: boolean
  /** Called with the view and the action its group lists in the schema; without it no action shows. */
  onAction?: (view: ViewIdOf<S>, details: ViewSwitcherActionDetails) => void
  /** The create item only shows with it, last in the popover. */
  onCreate?: () => void
  onValueChange?: (
    next: ViewIdOf<S>,
    details: ViewSwitcherChangeDetails,
  ) => void
  /** A change to the views is in flight: duplicate and update stay disabled. */
  pending?: boolean
  schema: S
  /** The selected view id, `null` for none; makes the switcher controlled. */
  value?: ViewSwitcherValue<S>
  /** By id of a group without views in the schema: the views that come from the server. */
  views?: ViewSwitcherRuntimeViews<S>
}

const vocabularyIcons: ViewSwitcherIconMap = {
  ...propertyIcons,
  ...viewSettingsIcons,
}

function resolveIcon(
  name: ViewSwitcherIconName | undefined,
  icons: ViewSwitcherIconMap | undefined,
): ReactNode {
  if (name === undefined) return null
  const Icon = Object.hasOwn(icons ?? {}, name)
    ? icons?.[name]
    : Object.hasOwn(vocabularyIcons, name)
      ? vocabularyIcons[name]
      : undefined
  return Icon ? <Icon aria-hidden="true" /> : null
}

interface ViewSwitcherContentProps<
  S extends AnyViewSwitcherSchema,
> extends Pick<
  ViewSwitcherProps<S>,
  | 'counts'
  | 'formatCountLabel'
  | 'icons'
  | 'loading'
  | 'locale'
  | 'onAction'
  | 'onCreate'
  | 'schema'
  | 'views'
> {
  current: ViewSwitcherValue<S>
  modified: boolean
  onSelect: (view: ViewSwitcherSchemaView, group: string) => void
  pending: boolean
  selected: ViewSwitcherSchemaView | undefined
  selectedGroup: ResolvedViewSwitcherGroup | undefined
}

function ViewSwitcherContent<S extends AnyViewSwitcherSchema>({
  counts,
  current,
  formatCountLabel,
  icons,
  loading,
  locale: localeProp,
  modified,
  onAction,
  onCreate,
  onSelect,
  pending,
  schema,
  selected,
  selectedGroup,
  views,
}: Readonly<ViewSwitcherContentProps<S>>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const texts = usePatternTexts(
    'collectionToolbar',
    defaultCollectionToolbarTexts,
  )
  const [query, setQuery] = useState('')
  const { labels, search } = schema
  const groups = resolveViewSwitcherGroups(schema, {
    loading,
    locale,
    query,
    views,
  })
  const countOf = counts as
    Readonly<Record<string, number | string | undefined>> | undefined

  const allows = (
    group: ResolvedViewSwitcherGroup,
    action: ViewSwitcherActionName,
  ) => onAction !== undefined && group.actions.includes(action)

  const runAction = (
    view: ViewSwitcherSchemaView,
    group: string,
    action: ViewSwitcherActionName,
  ) => onAction?.(view.id as ViewIdOf<S>, { action, group })

  const renderActions = (
    group: ResolvedViewSwitcherGroup,
    view: ViewSwitcherSchemaView,
  ) => {
    const rename = allows(group, 'rename')
    const duplicate = allows(group, 'duplicate')
    const remove = allows(group, 'delete')
    if (!rename && !duplicate && !remove) return undefined
    return (
      <>
        {rename ? (
          <MenuItem onClick={() => runAction(view, group.id, 'rename')}>
            <PencilSimpleIcon aria-hidden="true" />
            {labels?.rename ?? texts.renameView}
          </MenuItem>
        ) : null}
        {duplicate ? (
          <MenuItem
            disabled={pending}
            onClick={() => runAction(view, group.id, 'duplicate')}
          >
            <CopyIcon aria-hidden="true" />
            {labels?.duplicate ?? texts.duplicateView}
          </MenuItem>
        ) : null}
        {remove ? (
          <>
            {rename || duplicate ? <MenuSeparator /> : null}
            <MenuItem
              onClick={() => runAction(view, group.id, 'delete')}
              variant="destructive"
            >
              <TrashIcon aria-hidden="true" />
              {labels?.delete ?? texts.deleteView}
            </MenuItem>
          </>
        ) : null}
      </>
    )
  }

  const showsUpdate =
    modified &&
    selected !== undefined &&
    selectedGroup !== undefined &&
    allows(selectedGroup, 'update')

  const optionsTemplate = labels?.options ?? texts.viewOptions

  return (
    <>
      {search && showsViewSwitcherSearch(schema, views) ? (
        <ViewSwitcherSearch
          label={search.label}
          onValueChange={setQuery}
          placeholder={search.placeholder}
          value={query}
        />
      ) : null}
      {groups.map((group, index) => (
        <Fragment key={group.id}>
          {index > 0 && group.separated ? <Separator /> : null}
          <ViewSwitcherItems label={group.label} loading={group.loading}>
            {group.showLabel ? (
              <p
                aria-hidden="true"
                className="px-2 py-1 font-medium text-muted-foreground text-xs"
                data-slot="view-switcher-group-label"
              >
                {group.label}
              </p>
            ) : null}
            {group.views.map((view) => {
              const count = countOf?.[view.id]
              return (
                <ViewSwitcherItem
                  aria-label={
                    count === undefined || !formatCountLabel
                      ? undefined
                      : formatCountLabel(view.label, count)
                  }
                  count={count}
                  icon={resolveIcon(view.icon, icons)}
                  key={view.id}
                  label={view.label}
                  onSelect={() => onSelect(view, group.id)}
                  options={renderActions(group, view)}
                  optionsLabel={formatViewSwitcherLabel(
                    optionsTemplate,
                    view.label,
                  )}
                  selected={view.id === current}
                />
              )
            })}
          </ViewSwitcherItems>
        </Fragment>
      ))}
      {groups.length === 0 ? (
        <p
          className="px-2 py-1.5 text-muted-foreground text-sm"
          data-slot="view-switcher-empty"
        >
          {labels?.empty ?? texts.noViews}
        </p>
      ) : null}
      {showsUpdate || onCreate ? <Separator /> : null}
      {showsUpdate && selected && selectedGroup ? (
        <PopoverClose
          data-slot="view-switcher-update"
          onClick={() => runAction(selected, selectedGroup.id, 'update')}
          render={
            <Button
              className="w-full justify-start gap-2.5"
              disabled={pending}
              size="sm"
              type="button"
              variant="ghost"
            />
          }
        >
          <ArrowsClockwiseIcon aria-hidden="true" />
          {formatViewSwitcherLabel(
            labels?.update ?? texts.updateView,
            selected.label,
          )}
        </PopoverClose>
      ) : null}
      {onCreate ? (
        <ViewSwitcherCreate label={labels?.create} onClick={onCreate} />
      ) : null}
    </>
  )
}

/**
 * The view switcher from a static schema and the selected view id: search,
 * groups of views with their options menus, the empty text, the update item
 * and the create item. The schema holds the texts and decides which actions
 * each group shows; `onAction` receives them all. Every choice closes the
 * popover, and the search starts empty each time it opens. It sits inside a
 * `CollectionToolbar`.
 */
export function ViewSwitcher<S extends AnyViewSwitcherSchema>({
  className,
  defaultValue,
  icons,
  modified = false,
  onValueChange,
  pending = false,
  schema,
  value: controlledValue,
  views,
  ...content
}: Readonly<ViewSwitcherProps<S>>): ReactElement {
  const texts = usePatternTexts(
    'collectionToolbar',
    defaultCollectionToolbarTexts,
  )
  const isControlled = controlledValue !== undefined
  const [uncontrolledValue, setUncontrolledValue] = useState<
    ViewSwitcherValue<S>
  >(() =>
    defaultValue === undefined
      ? defaultViewSwitcherValue(schema)
      : defaultValue,
  )
  const current = isControlled ? controlledValue : uncontrolledValue
  const { labels } = schema
  const selectedGroup =
    current === null
      ? undefined
      : resolveViewSwitcherGroups(schema, { views }).find((group) =>
          group.views.some((view) => view.id === current),
        )
  const selected = selectedGroup?.views.find((view) => view.id === current)

  const select = (view: ViewSwitcherSchemaView, group: string) => {
    const next = view.id as ViewIdOf<S>
    if (!isControlled) setUncontrolledValue(next)
    onValueChange?.(next, { group })
  }

  const triggerLabel = selected
    ? formatViewSwitcherLabel(
        modified ? (labels?.modified ?? '{label}') : '{label}',
        selected.label,
      )
    : (labels?.trigger ?? texts.selectView)
  return (
    <ViewSwitcherMenu
      className={className}
      icon={selected ? resolveIcon(selected.icon, icons) : undefined}
      label={triggerLabel}
    >
      <ViewSwitcherContent
        {...content}
        current={current}
        icons={icons}
        modified={modified}
        onSelect={select}
        pending={pending}
        schema={schema}
        selected={selected}
        selectedGroup={selectedGroup}
        views={views}
      />
    </ViewSwitcherMenu>
  )
}
