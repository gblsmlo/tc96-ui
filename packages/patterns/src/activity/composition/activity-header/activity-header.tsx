'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { CollapsibleTrigger } from '@tc96/primitives/collapsible'
import { cn } from '@tc96/utils'
import { type ReactElement, useContext, useEffect } from 'react'
import type { ActivityHeaderProps } from '../../core'
import { ActivityTitleContext } from '../../store/activity-title'

/** The header of the feed: the title as an `h2` that names the `Activity` region, a muted count and the actions at the end. It is 32px high, and the actions take a line of their own when they do not fit. With `collapsible` the title is the button that shows and hides the `CollapsiblePanel` of the `Collapsible` around it. */
export function ActivityHeader({
  children,
  className,
  collapsible = false,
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
      className={cn(
        'flex min-h-8 flex-wrap items-center gap-x-2 gap-y-1',
        className,
      )}
      data-slot="activity-header"
      {...props}
    >
      <h2 className="font-medium text-sm" id={titleStore?.id}>
        {collapsible ? (
          <CollapsibleTrigger className="group/trigger flex items-center gap-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <CaretDownIcon
              aria-hidden="true"
              className="size-4 shrink-0 -rotate-90 transition-transform group-data-panel-open/trigger:rotate-0"
            />
            {title}
          </CollapsibleTrigger>
        ) : (
          title
        )}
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
