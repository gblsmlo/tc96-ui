'use client'

import { Card } from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import { type ReactElement, useId, useMemo, useState } from 'react'
import { recordGroupShellClassName } from '../../../records/record-group/lib/variants'
import type { ActivityProps } from '../../core'
import { ActivityTitleContext } from '../../store/activity-title'

/** The root of the feed: a `section` named by the `h2` of its `ActivityHeader`, or by `aria-label`. `plain` has no frame and no gutter; `card` is the COSS `Card`, in the shell of `RecordGroup`. */
export function Activity({
  'aria-label': ariaLabel,
  children,
  className,
  variant = 'plain',
  ...props
}: Readonly<ActivityProps>): ReactElement {
  const titleId = `activity-title-${useId()}`
  const [titleMounted, setTitleMounted] = useState(false)
  const titleStore = useMemo(
    () => ({ id: titleId, setMounted: setTitleMounted }),
    [titleId],
  )
  const body =
    variant === 'card' ? (
      <Card className={cn(recordGroupShellClassName, 'gap-4')}>{children}</Card>
    ) : (
      children
    )

  return (
    <ActivityTitleContext.Provider value={titleStore}>
      <section
        aria-label={ariaLabel}
        aria-labelledby={!ariaLabel && titleMounted ? titleId : undefined}
        className={cn(
          variant === 'plain' ? 'flex flex-col gap-4' : undefined,
          className,
        )}
        data-slot="activity"
        data-variant={variant}
        {...props}
      >
        {body}
      </section>
    </ActivityTitleContext.Provider>
  )
}
