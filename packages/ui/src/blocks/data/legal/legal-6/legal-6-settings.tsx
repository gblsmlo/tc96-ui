import { ArrowsDownUpIcon, ShapesIcon, UserIcon } from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { LegalSingleFilterSubmenu } from '../shared'
import { legal6Sorts } from './legal-6-options'
import type {
  Legal6Kind,
  Legal6Labels,
  Legal6Person,
  Legal6Sort,
} from './types'

export interface Legal6SettingsProps {
  kindFilter: string | null
  kinds: readonly Legal6Kind[]
  kindsLoading: boolean
  labels: Legal6Labels
  onKindFilterChange: (kindId: string | null) => void
  onOwnerFilterChange: (ownerId: string | null) => void
  onSortChange: (sort: Legal6Sort) => void
  ownerFilter: string | null
  owners: readonly Legal6Person[]
  ownersLoading: boolean
  sort: Legal6Sort
}

export function Legal6Settings({
  kindFilter,
  kinds,
  kindsLoading,
  labels,
  onKindFilterChange,
  onOwnerFilterChange,
  onSortChange,
  ownerFilter,
  owners,
  ownersLoading,
  sort,
}: Readonly<Legal6SettingsProps>) {
  return (
    <>
      <ViewSettingsSection label={labels.display}>
        <ViewSettingsSubmenu
          icon={ArrowsDownUpIcon}
          label={labels.sortBy}
          onValueChange={onSortChange}
          options={legal6Sorts.map((item) => ({
            label: labels.sorts[item],
            value: item,
          }))}
          value={sort}
        />
      </ViewSettingsSection>
      <MenuSeparator />
      <ViewSettingsSection label={labels.filters}>
        <LegalSingleFilterSubmenu
          allLabel={labels.allOwners}
          icon={UserIcon}
          label={labels.owner}
          loading={ownersLoading}
          onValueChange={onOwnerFilterChange}
          options={owners}
          value={ownerFilter}
        />
        <LegalSingleFilterSubmenu
          allLabel={labels.allKinds}
          icon={ShapesIcon}
          label={labels.kind}
          loading={kindsLoading}
          onValueChange={onKindFilterChange}
          options={kinds}
          value={kindFilter}
        />
      </ViewSettingsSection>
    </>
  )
}
