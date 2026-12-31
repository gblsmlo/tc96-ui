import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import { PersonAvatar } from '../../shared/person-avatar'
import { FinanceWidget14Skeleton } from './finance-widget-14-skeleton'
import { defaultFinanceWidget14Labels } from './labels'
import { settleUp } from './settle-up'
import type { FinanceWidget14Props } from './types'

/** Card with the payments that even out the people of a house, over what each one paid against what they should pay. */
export function FinanceWidget14({
  action,
  error,
  format: formatProp,
  labels: labelsProp,
  onRetry,
  onSettle,
  pending,
  people,
  title,
  ...props
}: Readonly<FinanceWidget14Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget14Labels, ...labelsProp }
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })
  const transfers = settleUp(people)
  const byId = new Map(people.map((person) => [person.id, person]))
  const scale = Math.max(
    1,
    ...people.map((person) => Math.max(person.paid, person.share)),
  )
  const width = (amount: number) => `${(Math.max(0, amount) / scale) * 100}%`

  return (
    <Widget
      action={action}
      data-widget="settle-up"
      empty={people.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget14Skeleton />}
      title={title}
      {...props}
    >
      {transfers.length ? (
        <ul className="grid gap-4" data-slot="settle-transfers">
          {transfers.map((transfer) => {
            const from = byId.get(transfer.fromId)
            const to = byId.get(transfer.toId)
            if (!from || !to) return null
            return (
              <li
                className="flex items-center justify-between gap-4"
                key={`${from.id}-${to.id}`}
              >
                <div className="grid min-w-0 gap-1">
                  <span className={widgetValueClassName.comfortable}>
                    {written(transfer.amount)}
                  </span>
                  <span className="text-sm">
                    {labels.transfer
                      .replace('{from}', from.label)
                      .replace('{to}', to.label)}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <PersonAvatar person={from} size="lg" />
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-4 text-muted-foreground rtl:rotate-180"
                  />
                  <PersonAvatar person={to} size="lg" />
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="font-medium text-lg">{labels.even}</p>
      )}
      <ul className="grid gap-4 border-t pt-4" data-slot="settle-people">
        {people.map((person) => (
          <li className="grid gap-2" key={person.id}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="min-w-0 truncate font-medium text-sm">
                {person.label}
              </span>
              <span className={widgetTextClassName.label}>
                {labels.paid
                  .replace('{paid}', written(person.paid))
                  .replace('{share}', written(person.share))}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="relative h-2 rounded-full bg-secondary"
            >
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: width(person.paid) }}
              />
              <span
                className="-inset-y-1 -translate-x-1/2 absolute w-1 rounded-full border border-card bg-muted-foreground rtl:translate-x-1/2"
                data-slot="settle-share"
                style={{ insetInlineStart: width(person.share) }}
              />
            </div>
          </li>
        ))}
      </ul>
      {onSettle && transfers.length ? (
        <Button onClick={() => onSettle(transfers)}>{labels.settle}</Button>
      ) : null}
    </Widget>
  )
}
