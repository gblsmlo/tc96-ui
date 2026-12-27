'use client'

import {
  CaretDownIcon,
  CaretUpIcon,
  ClockCounterClockwiseIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { type ReactElement, type ReactNode, useState } from 'react'
import { ActivityItem } from '../composition/activity-item/activity-item'

export interface ActivityUpdatesProps {
  children: ReactNode
  label: string
}

export function ActivityUpdates({
  children,
  label,
}: Readonly<ActivityUpdatesProps>): ReactElement {
  const [open, setOpen] = useState(false)
  const Caret = open ? CaretUpIcon : CaretDownIcon

  return (
    <>
      <ActivityItem
        data-updates=""
        icon={<ClockCounterClockwiseIcon />}
        kind="action"
      >
        <div className="flex h-8 items-center">
          <Button
            aria-expanded={open}
            className="max-w-full"
            onClick={() => setOpen(!open)}
            size="sm"
            variant="link"
          >
            <span className="truncate font-normal text-muted-foreground">
              {label}
            </span>
            <Caret aria-hidden="true" />
          </Button>
        </div>
      </ActivityItem>
      {open ? children : null}
    </>
  )
}
