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
  inbox1KindsOf,
  inbox1ReadFilters,
  inbox1ReceivedFilters,
  inbox1Sorts,
} from './inbox-1-options'
import type {
  Inbox1Category,
  Inbox1Kind,
  Inbox1Labels,
  Inbox1ReadFilter,
  Inbox1ReceivedFilter,
  Inbox1Sort,
} from './types'

export interface Inbox1SettingsProps {
  category: Inbox1Category | null
  kindFilter: Inbox1Kind | null
  labels: Inbox1Labels
  onKindFilterChange: (kind: Inbox1Kind | null) => void
  onReadFilterChange: (filter: Inbox1ReadFilter | null) => void
  onReceivedFilterChange: (filter: Inbox1ReceivedFilter | null) => void
  onSortChange: (sort: Inbox1Sort) => void
  readFilter: Inbox1ReadFilter | null
  receivedFilter: Inbox1ReceivedFilter | null
  sort: Inbox1Sort
}

const textOptions = <TValue extends string>(
  values: readonly TValue[],
  labelOf: Readonly<Record<TValue, string>>,
) => values.map((value) => ({ label: labelOf[value], value }))

export function Inbox1Settings({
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
}: Readonly<Inbox1SettingsProps>) {
  const kinds = inbox1KindsOf(category)

  return (
    <>
      <ViewSettingsSection label={labels.sort}>
        <ViewSettingsSubmenu<Inbox1Sort>
          icon={ArrowsDownUpIcon}
          label={labels.sortBy}
          onValueChange={onSortChange}
          options={textOptions(inbox1Sorts, labels.sorts)}
          value={sort}
        />
      </ViewSettingsSection>
      <ViewSettingsSection label={labels.filters}>
        <ViewSettingsSubmenu<Inbox1ReadFilter>
          all={{
            label: labels.allReadStates,
            onSelect: () => onReadFilterChange(null),
          }}
          icon={EnvelopeOpenIcon}
          label={labels.readFilter}
          onValueChange={onReadFilterChange}
          options={textOptions(inbox1ReadFilters, labels.readFilters)}
          value={readFilter ?? undefined}
        />
        <ViewSettingsSubmenu<Inbox1Kind>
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
        <ViewSettingsSubmenu<Inbox1ReceivedFilter>
          all={{
            label: labels.anyDate,
            onSelect: () => onReceivedFilterChange(null),
          }}
          icon={ClockIcon}
          label={labels.receivedFilter}
          onValueChange={onReceivedFilterChange}
          options={textOptions(inbox1ReceivedFilters, labels.receivedFilters)}
          value={receivedFilter ?? undefined}
        />
      </ViewSettingsSection>
    </>
  )
}
