'use client'

import {
  CheckIcon,
  ChecksIcon,
  ClockIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'

export type ChatDeliveryIndicatorProps = {
  /** Delivery step, shown as an icon: a clock, one check, two checks (`delivered`), two tinted checks (`read`) or a warning (`failed`). */
  status: 'sending' | 'sent' | 'delivered' | 'read' | 'failed'
  /** Text for the icon, used as its accessible name and tooltip. */
  label: string
}

/** An icon that tells a screen reader and a hover tooltip where a sent message is in delivery. */
export function ChatDeliveryIndicator({
  status,
  label,
}: ChatDeliveryIndicatorProps): ReactElement {
  const Icon = {
    sending: ClockIcon,
    sent: CheckIcon,
    delivered: ChecksIcon,
    read: ChecksIcon,
    failed: WarningCircleIcon,
  }[status]

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      data-slot="chat-delivery-indicator"
    >
      <Icon
        aria-hidden="true"
        className={cn(
          'size-3',
          status === 'read' && 'text-sky-600 dark:text-sky-400',
          status === 'failed' && 'text-destructive',
        )}
      />
    </span>
  )
}
