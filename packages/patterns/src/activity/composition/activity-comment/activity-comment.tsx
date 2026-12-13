'use client'

import { Card } from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import type { ActivityCommentProps } from '../../core'
import { ActivitySentence } from '../activity-sentence/activity-sentence'

/** A comment by a person, named by its author. `plain` keeps the header on the row and puts the body on a bordered surface 4px below it; `card` is a COSS `Card` with a 40px header of author, time and `actions`, and the body below. The variant is the comment's own, whatever the `Activity` variant. */
export function ActivityComment({
  actions,
  actor,
  children,
  className,
  time,
  variant = 'plain',
  verb,
  ...props
}: Readonly<ActivityCommentProps>): ReactElement {
  const authorId = `activity-comment-author-${useId()}`

  return (
    <article
      aria-labelledby={authorId}
      className={cn('min-w-0', className)}
      data-slot="activity-comment"
      data-variant={variant}
      {...props}
    >
      {variant === 'card' ? (
        <Card>
          <div
            className="flex h-10 items-center gap-2 border-b ps-3 pe-1 text-sm"
            data-slot="activity-comment-header"
          >
            <span className="font-medium" id={authorId}>
              {actor}
            </span>
            {time}
            {actions ? (
              <div className="ms-auto flex items-center gap-1">{actions}</div>
            ) : null}
          </div>
          <div className="p-3 text-sm" data-slot="activity-comment-body">
            {children}
          </div>
        </Card>
      ) : (
        <>
          <ActivitySentence
            actor={<span id={authorId}>{actor}</span>}
            time={time}
            verb={verb}
          />
          <div
            className="mt-1 rounded-lg border bg-card p-3 text-card-foreground text-sm"
            data-slot="activity-comment-body"
          >
            {children}
          </div>
        </>
      )}
    </article>
  )
}
