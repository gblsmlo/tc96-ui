'use client'

import { Gauge } from '@tc96/primitives/gauge'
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
        <span className="font-medium text-xs" id={labelId}>
          {usage.label}
        </span>
        <Gauge
          aria-labelledby={labelId}
          getAriaValueText={() => usage.valueLabel}
          max={usage.max}
          value={usage.value}
        />
        <span className="text-xs tabular-nums">{usage.valueLabel}</span>
      </div>
      {usage.description ? (
        <p className="text-xs">{usage.description}</p>
      ) : null}
      {usage.action}
    </div>
  )
}
