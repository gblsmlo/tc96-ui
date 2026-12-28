import { ShareBar } from '@tc96/blocks/widgets/finance-widget/shared/share-bar'
import { formatAmount } from '@tc96/core/helpers/format'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import type { ReactNode } from 'react'
import { amountFormat } from './finance-record-data.ts'

export interface FeesRow {
  readonly color?: string
  readonly detail?: string
  readonly id: string
  readonly label: string
  readonly value: number
}

function FeesRows({ rows }: Readonly<{ rows: readonly FeesRow[] }>) {
  return (
    <ul className="grid gap-3">
      {rows.map(({ color, detail, id, label, value }) => (
        <li className="flex min-w-0 items-center gap-3" key={id}>
          {color ? (
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: color }}
            />
          ) : null}
          <span className="min-w-0 flex-1 truncate text-sm">
            {label}
            {detail ? (
              <span className="ms-2 text-muted-foreground text-xs tabular-nums">
                {detail}
              </span>
            ) : null}
          </span>
          <span className="shrink-0 font-medium tabular-nums">
            {formatAmount(value, amountFormat)}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** The fees of a contract in the order of who collects them: what is late or due first, with what the delay added to it (`lateCharges`), then what came in against what is left, and the commands in the `footer`. */
export function FeesWidget({
  action,
  footer,
  headline,
  lateCharges = [],
  pending,
  received,
  remaining,
}: Readonly<{
  action?: ReactNode
  footer?: ReactNode
  headline: { readonly label: string; readonly value: number }
  lateCharges?: readonly FeesRow[]
  pending?: boolean
  received: { readonly count: number; readonly value: number }
  remaining: { readonly count: number; readonly value: number }
}>) {
  const parts = [
    {
      color: 'var(--success)',
      detail: `${received.count} parcelas`,
      id: 'received',
      label: 'Recebido',
      value: received.value,
    },
    {
      color: 'var(--info)',
      detail: `${remaining.count} parcelas`,
      id: 'remaining',
      label: 'Falta receber',
      value: remaining.value,
    },
  ]

  return (
    <Widget
      action={action}
      labels={{ loading: 'Carregando honorários' }}
      pending={pending}
      title="Honorários"
    >
      <Amount
        className={widgetValueClassName.comfortable}
        dimFraction
        format={amountFormat}
        label={headline.label}
        value={headline.value}
      />
      {lateCharges.length ? <FeesRows rows={lateCharges} /> : null}
      <ShareBar locale={amountFormat.locale} segments={parts} />
      <FeesRows rows={parts} />
      {footer}
    </Widget>
  )
}
