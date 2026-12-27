import { getInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivityItemProps } from '../../core'

/** One row of the feed, an `li` on a grid of a 24px leading (the `Avatar` of a `person`, or a rounded `IconFrame`), the content and an optional trailing column, 12px apart. A 1px rail runs down the center of the leading to the next row and stops at the last. */
export function ActivityItem({
  children,
  className,
  framed = false,
  icon,
  kind,
  person,
  replies,
  trailing,
  ...props
}: Readonly<ActivityItemProps>): ReactElement {
  return (
    <li
      className={cn(
        'relative grid grid-cols-[--spacing(6)_minmax(0,1fr)_auto] gap-x-3 not-last:pb-5 not-last:before:absolute not-last:before:start-2.75 not-last:before:bottom-1 not-last:before:w-px not-last:before:bg-border',
        framed ? 'not-last:before:top-10' : 'not-last:before:top-9',
        className,
      )}
      data-kind={kind}
      data-slot="activity-item"
      {...props}
    >
      <div
        className={cn(
          'flex h-8 items-center justify-center',
          framed ? 'mt-1' : undefined,
        )}
        data-slot="activity-item-leading"
      >
        {person ? (
          <Avatar aria-hidden="true" size="sm">
            {person.imageUrl ? (
              <AvatarImage alt="" src={person.imageUrl} />
            ) : null}
            <AvatarFallback>{getInitials(person.label)}</AvatarFallback>
          </Avatar>
        ) : (
          <IconFrame shape="rounded" size="xs">
            {icon}
          </IconFrame>
        )}
      </div>
      <div
        className={cn('min-w-0', trailing ? undefined : 'col-span-2')}
        data-slot="activity-item-content"
      >
        {children}
      </div>
      {trailing ? (
        <div
          className="flex h-8 items-center gap-1 self-start"
          data-slot="activity-item-trailing"
        >
          {trailing}
        </div>
      ) : null}
      {replies ? (
        <div className="col-span-2 col-start-2 min-w-0">{replies}</div>
      ) : null}
    </li>
  )
}
