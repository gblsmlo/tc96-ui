import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { CheckIcon, WarningCircleIcon } from '@phosphor-icons/react'
import {
  formatDate,
  formatRelativeTime,
  parseIsoDate,
} from '@tc96/core/helpers/date'
import { List } from '@tc96/patterns/list/composition/list/list'
import { Alert, AlertAction, AlertTitle } from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import { type RenderLink, renderAnchor } from '@tc96/primitives/render-anchor'
import { type ReactElement, useRef } from 'react'
import type {
  ChatInit6Deadline,
  ChatInit6DeadlinesOptions,
  ChatInit6Labels,
} from './types'

const DueIcon = propertyIcons.due
const centeredClassName = 'sm:row-span-2 sm:self-center'

interface DeadlineTimeOptions {
  locale?: string | undefined
  now?: Date | undefined
  timeZone?: string | undefined
}

function DeadlineTime({
  dueAt,
  locale: localeProp,
  now = new Date(),
  timeZone,
}: Readonly<DeadlineTimeOptions & Pick<ChatInit6Deadline, 'dueAt'>>) {
  const locale = useLocaleTag(localeProp)
  const date = parseIsoDate(dueAt)
  if (!date) return null
  return (
    <time className="flex flex-col items-end text-sm" dateTime={dueAt}>
      <span className="font-medium tabular-nums">
        {formatDate(date, 'time', { locale, timeZone })}
      </span>
      <span className="text-muted-foreground">
        {formatRelativeTime(date, now, locale)}
      </span>
    </time>
  )
}

export interface ChatInit6DeadlinesProps
  extends ChatInit6DeadlinesOptions, DeadlineTimeOptions {
  /** Every deadline is already in the composer. */
  added: boolean
  labels: ChatInit6Labels
  renderLink?: RenderLink | undefined
}

/** The alert of the deadlines that expire today, in one line: how many, a popover with the list, or a link to `deadlinesHref`, and a button that adds them to the chat. It cannot be dismissed: it leaves when the app stops passing the deadlines. */
export function ChatInit6Deadlines({
  added,
  deadlines,
  deadlinesError = false,
  deadlinesHref,
  labels,
  onDeadlinesAdd,
  onDeadlinesRetry,
  renderLink = renderAnchor,
  ...time
}: Readonly<ChatInit6DeadlinesProps>): ReactElement | null {
  const alertRef = useRef<HTMLDivElement>(null)

  if (deadlinesError)
    return (
      <Alert variant="error">
        <WarningCircleIcon aria-hidden="true" className={centeredClassName} />
        <AlertTitle className={centeredClassName}>
          {labels.deadlinesErrorTitle}
        </AlertTitle>
        {onDeadlinesRetry ? (
          <AlertAction>
            <Button onClick={onDeadlinesRetry} size="sm" variant="secondary">
              {labels.retry}
            </Button>
          </AlertAction>
        ) : null}
      </Alert>
    )
  if (deadlines.length === 0) return null

  return (
    <Alert ref={alertRef} role="status" variant="warning">
      <DueIcon aria-hidden="true" className={centeredClassName} />
      <AlertTitle className={centeredClassName}>
        {labels.deadlinesTitle(deadlines.length)}
      </AlertTitle>
      <AlertAction className="max-sm:-ms-2.5">
        {deadlinesHref ? (
          <Button render={renderLink(deadlinesHref)} size="sm" variant="ghost">
            {labels.viewDeadlines}
          </Button>
        ) : (
          <Popover>
            <PopoverTrigger render={<Button size="sm" variant="ghost" />}>
              {labels.viewDeadlines}
            </PopoverTrigger>
            <PopoverPopup
              align="end"
              anchor={alertRef}
              aria-label={labels.deadlinesTitle(deadlines.length)}
              className="w-[min(--spacing(96),calc(100vw-2rem))]"
            >
              <ul className="-m-3 flex flex-col">
                {deadlines.map((deadline) => (
                  <li key={deadline.id}>
                    <List
                      actions={
                        <DeadlineTime {...time} dueAt={deadline.dueAt} />
                      }
                      description={deadline.subject}
                      render={renderLink(deadline.href)}
                      title={deadline.title}
                      variant="plain"
                    />
                  </li>
                ))}
              </ul>
            </PopoverPopup>
          </Popover>
        )}
        {onDeadlinesAdd ? (
          <Button
            disabled={added}
            onClick={() => onDeadlinesAdd(deadlines.map(({ id }) => id))}
            size="sm"
            variant="secondary"
          >
            {added ? <CheckIcon aria-hidden="true" /> : null}
            {added ? labels.deadlinesAdded : labels.addDeadlines}
          </Button>
        ) : null}
      </AlertAction>
    </Alert>
  )
}
