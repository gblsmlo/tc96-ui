import { ArrowsDownUpIcon, SignpostIcon } from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { legalAllValue } from '../shared'
import { legal8FailureOrigins, legal8Sorts } from './legal-8-options'
import type { Legal8FailureOrigin, Legal8Labels, Legal8Sort } from './types'

export interface Legal8FailureSettingsProps {
  labels: Legal8Labels
  onOriginFilterChange: (origin: Legal8FailureOrigin | null) => void
  onSortChange: (sort: Legal8Sort) => void
  originFilter: Legal8FailureOrigin | null
  sort: Legal8Sort
}

export function Legal8FailureSettings({
  labels,
  onOriginFilterChange,
  onSortChange,
  originFilter,
  sort,
}: Readonly<Legal8FailureSettingsProps>) {
  return (
    <>
      <ViewSettingsSection label={labels.display}>
        <ViewSettingsSubmenu
          icon={ArrowsDownUpIcon}
          label={labels.sortBy}
          onValueChange={onSortChange}
          options={legal8Sorts.map((item) => ({
            label: labels.sorts[item],
            value: item,
          }))}
          value={sort}
        />
      </ViewSettingsSection>
      <MenuSeparator />
      <ViewSettingsSection label={labels.filters}>
        <ViewSettingsSubmenu
          icon={SignpostIcon}
          label={labels.origin}
          onValueChange={(value) =>
            onOriginFilterChange(
              legal8FailureOrigins.find((origin) => origin === value) ?? null,
            )
          }
          options={[
            { label: labels.allOrigins, value: legalAllValue },
            ...legal8FailureOrigins.map((origin) => ({
              label: labels.failureOrigins[origin],
              value: origin as string,
            })),
          ]}
          value={originFilter ?? legalAllValue}
        />
      </ViewSettingsSection>
    </>
  )
}
