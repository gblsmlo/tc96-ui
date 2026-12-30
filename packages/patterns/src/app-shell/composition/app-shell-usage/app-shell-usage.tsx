'use client'

import { Gauge } from '@tc96/primitives/gauge'
import { Text } from '@tc96/primitives/text'
import { type ReactElement, useId } from 'react'
import type { ShellUsage } from '../../core'

export interface AppShellUsageProps {
  /** The usage to show. */
  usage: ShellUsage
}

/**
 * A usage card for the sidebar footer, hidden while the sidebar is collapsed: a label, a `Gauge` and an optional action.
 */
export function AppShellUsage({
  usage,
}: Readonly<AppShellUsageProps>): ReactElement {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-sidebar-accent p-3 text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden">
      <div className="flex flex-col gap-2">
        <Text foreground="inherit" id={labelId} size="xs" weight="medium">
          {usage.label}
        </Text>
        <Gauge
          aria-labelledby={labelId}
          getAriaValueText={() => usage.valueLabel}
          max={usage.max}
          value={usage.value}
        />
        <Text className="tabular-nums" foreground="inherit" size="xs">
          {usage.valueLabel}
        </Text>
      </div>
      {usage.description ? (
        <Text foreground="inherit" render={<p />} size="xs">
          {usage.description}
        </Text>
      ) : null}
      {usage.action}
    </div>
  )
}
