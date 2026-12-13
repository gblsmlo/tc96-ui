import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivitySentenceProps } from '../../core'

/** The sentence of an entry: the actor, a muted verb, the subject, a muted preposition and the object, then the time after a dot. The first line is 32px high and centered on the leading track. */
export function ActivitySentence({
  actor,
  className,
  object,
  preposition,
  subject,
  time,
  verb,
  ...props
}: Readonly<ActivitySentenceProps>): ReactElement {
  return (
    <div
      className={cn('flex min-h-8 items-center', className)}
      data-slot="activity-sentence"
      {...props}
    >
      <p className="min-w-0 break-words text-sm">
        {actor}
        {verb ? (
          <>
            {' '}
            <span className="text-muted-foreground">{verb}</span>
          </>
        ) : null}
        {subject ? <> {subject}</> : null}
        {preposition ? (
          <>
            {' '}
            <span className="text-muted-foreground">{preposition}</span>
          </>
        ) : null}
        {object ? <> {object}</> : null}
        {time ? (
          <>
            {' '}
            <span aria-hidden="true" className="text-muted-foreground">
              ·
            </span>{' '}
            {time}
          </>
        ) : null}
      </p>
    </div>
  )
}
