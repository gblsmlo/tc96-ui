import type { CollectionRecordRenderer } from '@tc96/patterns/collection/parts'
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import type { FinancePartsOptions } from '../shared/types'
import {
  SavingsGoalDateCell,
  SavingsGoalLeftCell,
  SavingsGoalMonthlyCell,
  SavingsGoalOwnerCell,
  SavingsGoalSavedCell,
  SavingsGoalStateCell,
} from './finance-11-cells'
import type { finance11Definition } from './finance-11-definition'

/** A goal as a gallery card: its name, whose it is, the state beside the row menu, the meter of what is saved with its numbers, what is left, the amount a month and the date. A column hidden in the display menu leaves the card too. */
export const SavingsGoalCard: CollectionRecordRenderer<
  typeof finance11Definition,
  FinancePartsOptions
> = (props) => {
  const { labels, record, report, rowMenu, texts, visibleColumns } = props
  const shown = (column: string) => visibleColumns.includes(column)
  const facts = [
    { id: 'left', value: <SavingsGoalLeftCell {...props} /> },
    { id: 'monthly', value: <SavingsGoalMonthlyCell {...props} /> },
    { id: 'date', value: <SavingsGoalDateCell {...props} /> },
  ] as const
  return (
    <Card
      className="h-full min-h-52"
      density="medium"
      render={<article aria-label={record.title} />}
    >
      <CardHeader>
        <CardTitle
          className="min-w-0 text-base leading-6"
          render={(heading) => <h3 {...heading} />}
        >
          {record.canOpen ? (
            <button
              aria-label={texts.openRecord.replace('{label}', record.title)}
              className="line-clamp-2 max-w-full rounded-sm text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => report({ id: record.id, type: 'open' })}
              type="button"
            >
              {record.title}
            </button>
          ) : (
            <span className="line-clamp-2">{record.title}</span>
          )}
        </CardTitle>
        {shown('owner') ? (
          <CardDescription className="min-w-0">
            <SavingsGoalOwnerCell {...props} />
          </CardDescription>
        ) : null}
        {rowMenu === null && !shown('state') ? null : (
          <CardAction>
            <span className="flex items-center gap-2">
              {shown('state') ? <SavingsGoalStateCell {...props} /> : null}
              {rowMenu}
            </span>
          </CardAction>
        )}
      </CardHeader>
      <CardPanel className="grid content-start gap-4">
        <SavingsGoalSavedCell {...props} />
        <dl className="grid gap-2 text-sm">
          {facts
            .filter(({ id }) => shown(id))
            .map(({ id, value }) => (
              <div
                className="flex min-w-0 items-center justify-between gap-3"
                key={id}
              >
                <dt className="shrink-0 text-muted-foreground">
                  {labels.columns[id]}
                </dt>
                <dd className="min-w-0">{value}</dd>
              </div>
            ))}
        </dl>
      </CardPanel>
    </Card>
  )
}
