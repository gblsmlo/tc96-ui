'use client'

import { cn } from '@tc96/utils'
import { type ReactElement, useContext, useEffect } from 'react'
import type { ActivityHeaderProps } from '../../core'
import { ActivityTitleContext } from '../../store/activity-title'

/** The header of the feed: the title as an `h2` that names the `Activity` region, a muted count and the actions at the end. It is 32px high. */
export function ActivityHeader({
  children,
  className,
  count,
  title,
  ...props
}: Readonly<ActivityHeaderProps>): ReactElement {
  const titleStore = useContext(ActivityTitleContext)
  const setTitleMounted = titleStore?.setMounted

  useEffect(() => {
    setTitleMounted?.(true)
    return () => setTitleMounted?.(false)
  }, [setTitleMounted])

  return (
    <div
      className={cn('flex min-h-8 items-center gap-2', className)}
      data-slot="activity-header"
      {...props}
    >
      <h2 className="font-medium text-sm" id={titleStore?.id}>
        {title}
      </h2>
      {count !== undefined && count !== null ? (
        <span
          className="text-muted-foreground text-xs tabular-nums"
          data-slot="activity-count"
        >
          {count}
        </span>
      ) : null}
      {children ? (
        <div
          className="ms-auto flex items-center gap-1"
          data-slot="activity-header-actions"
        >
          {children}
        </div>
      ) : null}
    </div>
  )
}
