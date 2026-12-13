import {
  CircleNotchIcon,
  SkipForwardIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import type { FlowRunStatus } from '../../canvas/core'
import { flowStatusIconClassName } from '../lib/variants'

const icons = {
  failed: XCircleIcon,
  idle: statusAppearance.backlog.icon,
  'not-run': statusAppearance.backlog.icon,
  running: CircleNotchIcon,
  skipped: SkipForwardIcon,
  success: statusAppearance.done.icon,
} as const

export function StatusIcon({ status }: Readonly<{ status: FlowRunStatus }>) {
  const Icon = icons[status]
  return (
    <Icon
      aria-hidden="true"
      className={cn('size-4 shrink-0', flowStatusIconClassName[status])}
      data-slot="flow-status-icon"
      data-status={status}
    />
  )
}
