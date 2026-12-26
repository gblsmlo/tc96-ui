import { Card, CardPanel } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { WidgetSkeleton } from '../../shared/load-state'
import type { ContactDealsAlign } from './types'

/** Loading placeholder of `ContactDealsCard`, shaped like its loaded content. */
export function ContactDealsSkeleton({
  action,
  align,
  label,
}: Readonly<{
  /** Whether the card has a control under the list. */
  action: boolean
  /** Where the contact sits in the header. */
  align: ContactDealsAlign
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  const centered = align === 'center'

  return (
    <WidgetSkeleton label={label}>
      <Card density="medium">
        <CardPanel className="grid gap-5">
          <div
            className={cn(
              'flex items-center gap-4',
              centered && 'flex-col gap-3',
            )}
          >
            <Skeleton className="size-12 rounded-full" />
            <div
              className={cn(
                'flex flex-col gap-2',
                centered ? 'items-center' : 'flex-1',
              )}
            >
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
          <Skeleton className="h-16 w-full" />
          {['a', 'b', 'c'].map((id) => (
            <Skeleton className="h-9 w-full" key={id} />
          ))}
          {action ? <Skeleton className="h-9 w-full" /> : null}
        </CardPanel>
      </Card>
    </WidgetSkeleton>
  )
}
