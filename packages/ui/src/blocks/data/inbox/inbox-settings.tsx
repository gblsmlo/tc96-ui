import {
  ArrowsDownUpIcon,
  ClockIcon,
  EnvelopeOpenIcon,
  TagIcon,
} from '@phosphor-icons/react'
import {
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import {
  inboxKindsOf,
  inboxReadFilters,
  inboxReceivedFilters,
  inboxSorts,
} from './inbox-options'
import type {
  InboxCategory,
  InboxKind,
  InboxLabels,
  InboxReadFilter,
  InboxReceivedFilter,
  InboxSort,
} from './types'

export interface InboxSettingsProps {
  /** The selected category; `null` means every category. */
  category: InboxCategory | null
  /** The active kind filter. */
  kindFilter: InboxKind | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: InboxLabels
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
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: InboxSort
}

const textOptions = <TValue extends string>(
  values: readonly TValue[],
  labelOf: Readonly<Record<TValue, string>>,
) => values.map((value) => ({ label: labelOf[value], value }))

/** Renders the settings part of `Inbox`. Takes prepared data through props; it never fetches or persists. */
export function InboxSettings({
  category,
  kindFilter,
  labels,
  onKindFilterChange,
  onReadFilterChange,
  onReceivedFilterChange,
  onSortChange,
  readFilter,
  receivedFilter,
  sort,
}: Readonly<InboxSettingsProps>) {
  const kinds = inboxKindsOf(category)

  return (
    <>
      <ViewSettingsSection label={labels.sort}>
        <ViewSettingsSubmenu<InboxSort>
          icon={ArrowsDownUpIcon}
          label={labels.sortBy}
          onValueChange={onSortChange}
          options={textOptions(inboxSorts, labels.sorts)}
          value={sort}
        />
      </ViewSettingsSection>
      <ViewSettingsSection label={labels.filters}>
        <ViewSettingsSubmenu<InboxReadFilter>
          all={{
            label: labels.allReadStates,
            onSelect: () => onReadFilterChange(null),
          }}
          icon={EnvelopeOpenIcon}
          label={labels.readFilter}
          onValueChange={onReadFilterChange}
          options={textOptions(inboxReadFilters, labels.readFilters)}
          value={readFilter ?? undefined}
        />
        <ViewSettingsSubmenu<InboxKind>
          all={{
            label: labels.allKinds,
            onSelect: () => onKindFilterChange(null),
          }}
          icon={TagIcon}
          label={labels.kind}
          onValueChange={onKindFilterChange}
          options={textOptions(kinds, labels.kinds)}
          value={kindFilter ?? undefined}
        />
        <ViewSettingsSubmenu<InboxReceivedFilter>
          all={{
            label: labels.anyDate,
            onSelect: () => onReceivedFilterChange(null),
          }}
          icon={ClockIcon}
          label={labels.receivedFilter}
          onValueChange={onReceivedFilterChange}
          options={textOptions(inboxReceivedFilters, labels.receivedFilters)}
          value={receivedFilter ?? undefined}
        />
      </ViewSettingsSection>
    </>
  )
}
