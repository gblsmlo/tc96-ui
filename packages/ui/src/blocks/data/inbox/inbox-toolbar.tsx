import {
  ArrowsDownUpIcon,
  ClockIcon,
  EnvelopeOpenIcon,
} from '@phosphor-icons/react'
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import {
  ViewSettingsMenu,
  type ViewSettingsSchemaOption,
  type ViewSettingsValue,
} from '@tc96/ui/patterns/view-settings/components'
import { type ReactNode, useMemo } from 'react'
import {
  inboxKinds,
  inboxKindsOf,
  inboxReadFilters,
  inboxReceivedFilters,
  inboxSorts,
} from './inbox-options'
import {
  createInboxViewSettings,
  type InboxViewSettingsSchema,
} from './inbox-schema-ui'
import type {
  InboxCategory,
  InboxKind,
  InboxLabels,
  InboxReadFilter,
  InboxReceivedFilter,
  InboxSort,
} from './types'

export interface InboxToolbarProps {
  /** The selected category; `null` means every category. */
  category: InboxCategory | null
  /** The active kind filter. */
  kindFilter: InboxKind | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: InboxLabels
  /** Content of the left toolbar slot. */
  left: ReactNode
  /** Called with the new kind filter when the user changes it. */
  onKindFilterChange: (kind: InboxKind | null) => void
  /** Called with the new read filter when the user changes it. */
  onReadFilterChange: (filter: InboxReadFilter | null) => void
  /** Called with the new received filter when the user changes it. */
  onReceivedFilterChange: (filter: InboxReceivedFilter | null) => void
  /** Called with the new sort when the user changes it. */
  onSortChange: (sort: InboxSort) => void
  /** The active read state filter; `null` means no filter. */
  readFilter: InboxReadFilter | null
  /** The active received time filter; `null` means no filter. */
  receivedFilter: InboxReceivedFilter | null
  /** The active sort. */
  sort: InboxSort
  /** The Exibição menu as data; built from `labels` when absent. */
  viewSettingsSchema?: InboxViewSettingsSchema
}

const icons = {
  read: EnvelopeOpenIcon,
  received: ClockIcon,
  sort: ArrowsDownUpIcon,
}

const choose = <TValue extends string>(
  values: readonly TValue[],
  value: string | null,
): TValue | null =>
  value === null ? null : (values.find((item) => item === value) ?? null)

const valueOptions = <TValue extends string>(
  values: readonly TValue[],
  labelOf: Readonly<Record<TValue, string>>,
): ViewSettingsSchemaOption[] =>
  values.map((value) => ({ label: labelOf[value], value }))

/** Toolbar of `Inbox`: composes the collection toolbar and the view settings menu. Reports every change through its callbacks; it never filters or fetches. */
export function InboxToolbar({
  category,
  kindFilter,
  labels,
  left,
  onKindFilterChange,
  onReadFilterChange,
  onReceivedFilterChange,
  onSortChange,
  readFilter,
  receivedFilter,
  sort,
  viewSettingsSchema,
}: Readonly<InboxToolbarProps>) {
  const schema = useMemo(
    () => viewSettingsSchema ?? createInboxViewSettings(labels),
    [labels, viewSettingsSchema],
  )
  const value: ViewSettingsValue<typeof schema> = {
    kind: kindFilter,
    read: readFilter,
    received: receivedFilter,
    sort,
  }

  return (
    <CollectionToolbar
      aria-label={labels.toolbar}
      className="min-h-14 flex-wrap gap-y-3"
      left={left}
      right={
        <ViewSettingsMenu
          formatTriggerLabel={labels.filterCount}
          icons={icons}
          onValueChange={(next) => {
            if (next.sort !== value.sort) {
              const nextSort = choose(inboxSorts, next.sort)
              if (nextSort) onSortChange(nextSort)
            }
            if (next.read !== value.read) {
              onReadFilterChange(choose(inboxReadFilters, next.read))
            }
            if (next.kind !== value.kind) {
              onKindFilterChange(choose(inboxKinds, next.kind))
            }
            if (next.received !== value.received) {
              onReceivedFilterChange(
                choose(inboxReceivedFilters, next.received),
              )
            }
          }}
          options={{
            kind: valueOptions(inboxKindsOf(category), labels.kinds),
            read: valueOptions(inboxReadFilters, labels.readFilters),
            received: valueOptions(
              inboxReceivedFilters,
              labels.receivedFilters,
            ),
            sort: valueOptions(inboxSorts, labels.sorts),
          }}
          schema={schema}
          value={value}
        />
      }
    />
  )
}
