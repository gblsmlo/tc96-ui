import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { EditableInputCell } from '@tc96/patterns/layout-shared/components/editable-input-cell'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Meter } from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import {
  FinanceAmountField,
  FinanceToneTextField,
} from '../shared/finance-fields'
import { parseFinanceAmount } from '../shared/finance-options'
import { budgetInputOf, formatBudgetShare } from './budget-values'
import type { finance10Definition } from './finance-10-definition'
import type { BudgetState, Finance10PartsOptions } from './types'

/** The props every cell of `finance10Parts` receives. */
export type Finance10CellProps = CollectionCellProps<
  typeof finance10Definition,
  Finance10PartsOptions
>

/** The texts the meter of a line or of the month reads from the definition. */
export interface BudgetUsedTexts {
  noValue: string
  states: Readonly<Record<BudgetState, string>>
  usedShare: string
}

/** The category of the line, over its parent category when it is a subcategory. */
export function BudgetTitleCell({ record }: Finance10CellProps) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium">{record.title}</span>
      {record.parent ? (
        <span className="truncate text-muted-foreground text-xs">
          {record.parent}
        </span>
      ) : null}
    </span>
  )
}

/** The planned amount, edited in place on a line with `canEdit`: a confirmed value reports `edit` on `plannedCents`. */
export function BudgetPlannedCell(cell: Finance10CellProps) {
  const { labels, locale, options, record, report, texts } = cell
  if (!record.canEdit)
    return (
      <FinanceAmountField
        cell={cell}
        cents={record.plannedCents}
        label={labels.columns.planned}
      />
    )
  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-start rounded-sm',
        record.changed && 'bg-warning/8',
      )}
      data-changed={record.changed || undefined}
    >
      <span className="min-w-0 flex-1 font-medium">
        <EditableInputCell
          alignClassName="text-start"
          cellSelector='[data-slot="table-cell"]'
          columnId="plannedCents"
          meta={{
            formatValue: (text) => {
              const cents = parseFinanceAmount(text, locale)
              return cents === null ? text : options.formatAmount(cents)
            },
            getCellError: () => record.plannedError,
            label: labels.columns.planned,
            validate: (text) =>
              parseFinanceAmount(text, locale) === null
                ? texts.plannedInvalid
                : undefined,
          }}
          numeric
          onValueChange={({ value }) => {
            const cents = parseFinanceAmount(value, locale)
            if (cents !== null && cents !== record.plannedCents)
              report({
                field: 'plannedCents',
                id: record.id,
                type: 'edit',
                value: cents,
              })
          }}
          row={{ id: record.id, index: 0, original: record }}
          slot="data-table-input-cell"
          triggerAttribute="data-table-input-trigger"
          value={budgetInputOf(record.plannedCents, locale)}
        />
      </span>
      {record.changed ? <span className="sr-only">{texts.changed}</span> : null}
    </div>
  )
}

/** What is left of the planned amount, or by how much the line passed it. */
export function BudgetLeftCell(cell: Finance10CellProps) {
  const { labels, options, record, texts } = cell
  if (record.leftCents < 0)
    return (
      <FinanceToneTextField
        value={{
          label: texts.overBy.replace(
            '{amount}',
            options.formatAmount(-record.leftCents),
          ),
          tone: 'danger',
        }}
      />
    )
  return (
    <FinanceAmountField
      cell={cell}
      cents={record.leftCents}
      label={labels.columns.left}
    />
  )
}

/** The share of a planned amount already spent: a meter, its percentage and, from the share that warns, the state in a badge with its own icon and text. */
export function BudgetUsed({
  label,
  locale,
  plannedCents,
  share,
  spentCents,
  state,
  texts,
}: Readonly<{
  /** Accessible name of the meter. */
  label: string
  /** BCP 47 locale of the percentage. */
  locale: string
  /** Planned amount in integer cents. */
  plannedCents: number
  /** Spent over planned, `null` when nothing is planned. */
  share: number | null
  /** Spent amount in integer cents. */
  spentCents: number
  /** `warning` and `over` show their badge; `within` shows none. */
  state: BudgetState
  /** The definition texts the meter reads. */
  texts: BudgetUsedTexts
}>) {
  const percent =
    share === null ? texts.noValue : formatBudgetShare(share, locale)
  const used =
    share === null ? null : texts.usedShare.replace('{share}', percent)
  return (
    <div
      className="flex min-w-0 items-center gap-3"
      data-slot="budget-used"
      data-state={state}
    >
      <div className="w-20 shrink-0">
        <Meter
          aria-label={label}
          getAriaValueText={() => used ?? texts.states[state]}
          max={Math.max(plannedCents, 1)}
          value={Math.max(spentCents, 0)}
        />
      </div>
      <span
        aria-hidden="true"
        className="w-10 shrink-0 text-muted-foreground text-xs tabular-nums"
      >
        {percent}
      </span>
      {state === 'within' ? null : (
        <StatusBadge status={state === 'over' ? 'error' : 'warning'}>
          {texts.states[state]}
        </StatusBadge>
      )}
    </div>
  )
}

/** The share of the planned amount already spent. */
export function BudgetUsedCell({
  labels,
  locale,
  record,
  texts,
}: Finance10CellProps) {
  return (
    <BudgetUsed
      label={labels.columns.used}
      locale={locale}
      plannedCents={record.plannedCents}
      share={record.usedShare}
      spentCents={record.spentCents}
      state={record.state}
      texts={texts}
    />
  )
}
