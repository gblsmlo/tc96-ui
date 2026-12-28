'use client'

import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { propertyToneClassName } from '@tc96/core/property-tone'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { cn } from '@tc96/utils'
import { financeInvoiceStateAppearance } from '../shared/finance-invoice-appearance'
import type { FinanceInvoiceState } from '../shared/finance-invoices'
import type { finance9Definition } from './finance-9-definition'
import type { Finance9PartsOptions } from './types'

type InvoicesProps = Pick<
  CollectionSlotProps<typeof finance9Definition, Finance9PartsOptions>,
  'locale' | 'options' | 'pending' | 'report' | 'texts'
>

const monthText = (
  month: string,
  format: 'month' | 'monthLong',
  locale: string,
): string => {
  const parsed = parseDayOrInstant(`${month.slice(0, 7)}-01`)
  return parsed ? formatDate(parsed, format, { locale }) : month
}

const dayText = (day: string, locale: string): string => {
  const parsed = parseDayOrInstant(day.slice(0, 10))
  return parsed ? formatDate(parsed, 'date', { locale }) : ''
}

/** The state of an invoice as its icon and its words: the icon alone carries the tone, so the words tell the states apart. */
function InvoiceStateMark({
  iconClassName,
  state,
  texts,
}: Readonly<{
  /** Size of the icon, which follows the text around it. */
  iconClassName: string
  state: FinanceInvoiceState
  /** The definition texts: the words are `invoiceStates`. */
  texts: InvoicesProps['texts']
}>) {
  const { icon: Icon, tone } = financeInvoiceStateAppearance[state]
  return (
    <span className="flex min-w-0 items-center gap-1.5" data-state={state}>
      <Icon
        aria-hidden="true"
        className={cn('shrink-0', iconClassName, propertyToneClassName[tone])}
      />
      <span className="truncate">{texts.invoiceStates[state]}</span>
    </span>
  )
}

/** The strip above the purchases (`slots.beforeRecords`): the invoices of the card by month, each with its total and its state, where choosing one reports the `invoice` event; under them the total, the state and the due day of the chosen one, with Pay invoice when it allows it, which reports the `pay` event. It keeps no choice: the chosen invoice is `options.invoiceId`. */
export function CardInvoices({
  locale,
  options,
  pending,
  report,
  texts,
}: Readonly<InvoicesProps>) {
  const { formatAmount, invoiceId, invoices } = options
  if (invoices.length === 0) return null
  const chosen = invoices.find(({ id }) => id === invoiceId)

  return (
    <Widget data-widget="card-invoices" density="medium" title={texts.invoices}>
      <ToggleGroup
        aria-label={texts.invoiceChoice}
        className="grid w-full grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-1"
        onValueChange={([next]: readonly string[]) => {
          if (next !== undefined && next !== invoiceId)
            report({ event: 'invoice', payload: next, type: 'event' })
        }}
        value={chosen ? [chosen.id] : []}
      >
        {invoices.map((invoice) => (
          <ToggleGroupItem
            className="h-auto min-w-0 flex-col items-start justify-start gap-0.5 px-3 py-2 sm:h-auto"
            key={invoice.id}
            value={invoice.id}
          >
            <span className="font-normal text-xs">
              {monthText(invoice.month, 'month', locale)}
            </span>
            <span className="tabular-nums">
              {formatAmount(invoice.totalCents)}
            </span>
            <span className="max-w-full font-normal text-xs">
              <InvoiceStateMark
                iconClassName="size-3.5"
                state={invoice.state}
                texts={texts}
              />
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {chosen ? (
        <div
          className="flex flex-wrap items-end justify-between gap-4 border-t pt-4"
          data-slot="card-invoice-chosen"
        >
          <dl className="flex min-w-0 flex-wrap gap-x-8 gap-y-3">
            <div className="grid min-w-0 gap-1">
              <dt className={widgetTextClassName.label}>
                {texts.invoiceTotal.replace(
                  '{month}',
                  monthText(chosen.month, 'monthLong', locale),
                )}
              </dt>
              <dd className={widgetTextClassName.statValue}>
                {formatAmount(chosen.totalCents)}
              </dd>
            </div>
            <div className="grid min-w-0 gap-1">
              <dt className={widgetTextClassName.label}>
                {texts.invoiceState}
              </dt>
              <dd className={widgetTextClassName.statValue}>
                <InvoiceStateMark
                  iconClassName="size-4.5"
                  state={chosen.state}
                  texts={texts}
                />
              </dd>
            </div>
            <div className="grid min-w-0 gap-1">
              <dt className={widgetTextClassName.label}>{texts.invoiceDue}</dt>
              <dd className={widgetTextClassName.statValue}>
                {dayText(chosen.dueOn, locale)}
              </dd>
            </div>
          </dl>
          {chosen.canPay ? (
            <Button
              disabled={pending}
              onClick={() =>
                report({ event: 'pay', payload: chosen.id, type: 'event' })
              }
              type="button"
            >
              {texts.payInvoice}
            </Button>
          ) : null}
        </div>
      ) : null}
    </Widget>
  )
}
