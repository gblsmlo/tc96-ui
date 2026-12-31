import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import { PersonAvatar } from '../../shared/person-avatar'
import { FinanceWidget15Skeleton } from './finance-widget-15-skeleton'
import { defaultFinanceWidget15Labels } from './labels'
import type { FinanceWidget15Props } from './types'

/** Card with one column per person, as full as what is left of the allowance, and the one request that waits for an answer. */
export function FinanceWidget15({
  action,
  error,
  format: formatProp,
  labels: labelsProp,
  onAnswer,
  onRetry,
  pending,
  people,
  request,
  title,
  ...props
}: Readonly<FinanceWidget15Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget15Labels, ...labelsProp }
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })

  return (
    <Widget
      action={action}
      data-widget="allowances"
      empty={people.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget15Skeleton />}
      title={title}
      {...props}
    >
      <ul className="flex gap-4" data-slot="allowance-people">
        {people.map((person) => (
          <li className="grid min-w-0 flex-1 gap-3" key={person.id}>
            <div
              aria-hidden="true"
              className="flex h-20 items-end overflow-hidden rounded-lg bg-secondary"
            >
              <div
                className="w-full rounded-lg bg-primary"
                data-slot="allowance-level"
                style={{
                  height: `${Math.min(1, Math.max(0, person.left / (person.total || 1))) * 100}%`,
                }}
              />
            </div>
            <div className="flex items-center gap-2">
              <PersonAvatar person={person} />
              <div className="grid min-w-0">
                <span className="truncate text-sm">{person.label}</span>
                <span className="truncate font-medium text-lg tabular-nums leading-tight">
                  {written(person.left)}{' '}
                  <span className="font-normal text-muted-foreground text-xs">
                    {labels.of.replace('{total}', written(person.total))}
                  </span>
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {request ? (
        <div
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t pt-4"
          data-slot="allowance-request"
        >
          <div className="grid min-w-0 gap-0.5">
            <p className="font-medium text-sm">
              {labels.asked
                .replace('{name}', request.name)
                .replace('{amount}', written(request.amount))}
            </p>
            <p className={widgetTextClassName.caption}>{request.reason}</p>
          </div>
          {onAnswer ? (
            <div className="flex gap-2">
              <Button
                onClick={() => onAnswer(request.id, false)}
                variant="ghost"
              >
                {labels.decline}
              </Button>
              <Button
                onClick={() => onAnswer(request.id, true)}
                variant="outline"
              >
                {labels.approve}
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </Widget>
  )
}
