import { Badge } from '@tc96/primitives/badge'
import { Skeleton } from '@tc96/primitives/skeleton'
import { TabsList, TabsTab } from '@tc96/primitives/tabs'
import { Text } from '@tc96/primitives/text'
import type { RecordSingleAlert } from './types'

export interface RecordSingleTab {
  alert?: RecordSingleAlert
  count?: number
  id: string
  label: string
}

export const recordSingleAlertVariant = {
  danger: 'error',
  warning: 'warning',
} as const

/** The title of the record, with a skeleton while it loads. */
export function RecordSingleTitle({
  loadingLabel,
  pending,
  title,
}: Readonly<{ loadingLabel: string; pending: boolean; title?: string }>) {
  return pending ? (
    <output aria-busy="true" aria-label={loadingLabel}>
      <Skeleton className="h-8 w-2/3" />
    </output>
  ) : (
    <Text
      family="heading"
      render={<h1>{title}</h1>}
      size="2xl"
      tracking="tight"
      weight="semibold"
    />
  )
}

/** The tabs of the pages of a record, each with its count or its warning. */
export function RecordSingleTabs({
  label,
  tabs,
}: Readonly<{ label: string; tabs: readonly RecordSingleTab[] }>) {
  return (
    <div className="overflow-x-auto border-b">
      <TabsList aria-label={label} variant="underline">
        {tabs.map((tab) => (
          <TabsTab key={tab.id} value={tab.id}>
            {tab.label}
            {tab.alert ? (
              <Badge variant={recordSingleAlertVariant[tab.alert.tone]}>
                {tab.alert.label}
              </Badge>
            ) : tab.count ? (
              <Badge variant="secondary">{tab.count}</Badge>
            ) : null}
          </TabsTab>
        ))}
      </TabsList>
    </div>
  )
}
