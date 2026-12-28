import type { CollectionRecordRenderer } from '@tc96/patterns/collection/parts'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { FinanceAmountField, FinanceOwnerField } from '../shared/finance-fields'
import type { FinancePartsOptions } from '../shared/types'
import type { finance8Definition } from './finance-8-definition'
import {
  CreditCardArchivedMark,
  CreditCardInvoiceState,
  CreditCardLimitMeter,
  creditCardCaption,
  creditCardDayText,
} from './finance-8-fields'

/** A credit card as a gallery card: the name that opens its invoice, the brand and the last digits, the row menu, the limit in use with what is left, the invoice with its state and its two days, and the holder. */
export const Finance8Card: CollectionRecordRenderer<
  typeof finance8Definition,
  FinancePartsOptions
> = (props) => {
  const { catalogs, labels, locale, record, report, rowMenu, texts } = props
  return (
    <Card
      className="h-full min-h-52"
      density="compact"
      render={<article aria-label={record.title} />}
    >
      <CardHeader className="gap-1">
        <CardTitle
          className="flex min-w-0 items-center gap-2 text-base leading-6"
          render={(heading) => <h3 {...heading} />}
        >
          <button
            aria-label={texts.openRecord.replace('{label}', record.title)}
            className="min-w-0 truncate text-start outline-none after:absolute after:inset-0 after:rounded-[calc(var(--card-radius,var(--radius-lg))-1px)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            onClick={() => report({ id: record.id, type: 'open' })}
            type="button"
          >
            {record.title}
          </button>
          <CreditCardArchivedMark {...props} />
        </CardTitle>
        <CardDescription className="truncate tabular-nums">
          {creditCardCaption(props)}
        </CardDescription>
        {rowMenu === null ? null : (
          <CardAction className="relative z-10">{rowMenu}</CardAction>
        )}
      </CardHeader>
      <CardPanel className="grid content-start gap-4">
        <CreditCardLimitMeter {...props} />
        <div className="grid gap-1.5 border-t pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-muted-foreground text-xs">
              {labels.columns.invoice}
            </span>
            <FinanceAmountField
              cell={props}
              cents={record.invoiceCents}
              label={labels.columns.invoice}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <CreditCardInvoiceState {...props} />
            <span className="text-muted-foreground text-xs tabular-nums">
              {texts.closesOn.replace(
                '{day}',
                creditCardDayText(record.closesOn, locale),
              )}
              <span aria-hidden="true"> · </span>
              {texts.dueOn.replace(
                '{day}',
                creditCardDayText(record.dueOn, locale),
              )}
            </span>
          </div>
        </div>
      </CardPanel>
      <CardFooter>
        <FinanceOwnerField
          label={labels.columns.holder}
          owners={catalogs.holders ?? []}
          placeholder={texts.noHolder}
          value={record.holderId}
        />
      </CardFooter>
    </Card>
  )
}
