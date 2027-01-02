'use client'

import { type ReactElement, useContext, useEffect } from 'react'
import { RecordGroupHeader } from '../../../records/record-group/components/record-group-header'
import type { ActivityHeaderProps } from '../../core'
import { ActivityTitleContext } from '../../store/activity-title'

/** The header of the feed: the title as an `h2` that names the `Activity` region, its count in a badge and the actions at the end, drawn as the header of a `RecordGroup`. The actions take a line of their own when they do not fit. With `collapsible` the title is the button that shows and hides the `CollapsiblePanel` of the `Collapsible` around it. */
export function ActivityHeader({
  children,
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
    <RecordGroupHeader
      actions={children}
      chevron="start"
      collapsible={collapsible}
      count={count}
      data-slot="activity-header"
      title={title}
      titleId={titleStore?.id}
      variant="plain"
      wrap
      {...props}
    />
  )
}
