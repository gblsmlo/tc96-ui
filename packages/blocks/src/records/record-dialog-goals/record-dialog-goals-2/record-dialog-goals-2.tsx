'use client'

import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import { Label } from '@tc96/primitives/label'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@tc96/primitives/number-field'
import { useId, useState } from 'react'
import { DialogNote } from '../../shared/record-dialog/dialog-note'
import { DialogSection } from '../../shared/record-dialog/dialog-section'
import { goalPlanByAmount } from '../shared/goal-plan'
import { goalAmountFormat } from '../shared/goal-texts'
import { defaultRecordDialogGoals2Labels } from './labels'
import { recordDialogGoals2Schema } from './record-dialog-goals-2-schema-ui'
import type { RecordDialogGoals2Props, SplitGoal } from './types'

type Shares = Readonly<Record<string, number>>

const noShares: Shares = {}

/** The dialog that splits money left over between the goals: each one shows when it ends with its part, and what is not split stays as a cushion. It warns about the bills still open. It never saves and never fetches: `onCreate` receives the parts in integer cents. */
export function RecordDialogGoals2({
  currency = 'BRL',
  goals,
  labels: labelsProp,
  locale = 'en-US',
  onCreate,
  onOpenChange,
  openBillsCents = 0,
  schema = recordDialogGoals2Schema,
  today,
  ...props
}: Readonly<RecordDialogGoals2Props>) {
  const labels = { ...defaultRecordDialogGoals2Labels, ...labelsProp }
  const id = useId()
  const [shares, setShares] = useState(noShares)
  const format = goalAmountFormat(currency, locale)
  const written = (cents: number) => formatAmount(cents / 100, format)
  const split = goals.reduce((sum, goal) => sum + (shares[goal.id] ?? 0), 0)

  function resultOf(goal: SplitGoal) {
    const remaining = goal.remainingCents - (shares[goal.id] ?? 0)
    if (remaining <= 0) return labels.ready
    const plan = goalPlanByAmount(remaining, today, goal.monthlyCents)
    const end = plan ? parseDayOrInstant(plan.endsOn) : null
    return end
      ? labels.ends.replace('{date}', formatDate(end, 'month', { locale }))
      : null
  }

  return (
    <RecordDialogForm
      {...props}
      dirty={split > 0}
      layout="row"
      locale={locale}
      onCreate={async ({ amountCents }) => {
        const amount = amountCents ?? 0
        await onCreate({
          amountCents: amount,
          cushionCents: amount - split,
          shares: goals
            .map((goal) => ({ cents: shares[goal.id] ?? 0, goalId: goal.id }))
            .filter((share) => share.cents > 0),
        })
        setShares(noShares)
      }}
      onOpenChange={(open) => {
        onOpenChange(open)
        if (!open) setShares(noShares)
      }}
      schema={schema}
      submitDisabled={({ amountCents }) => split > (amountCents ?? 0)}
      today={today}
    >
      {({ amountCents }) => {
        const left = (amountCents ?? 0) - split
        return (
          <DialogSection title={labels.parts}>
            {openBillsCents > 0 ? (
              <DialogNote tone="warning">
                {labels.bills.replace('{amount}', written(openBillsCents))}
              </DialogNote>
            ) : null}
            <ul className="grid gap-3">
              {goals.map((goal) => {
                const result = resultOf(goal)
                return (
                  <li
                    className="grid grid-cols-[1fr_8rem] items-center gap-3"
                    key={goal.id}
                  >
                    <div className="grid min-w-0 gap-0.5">
                      <Label className="text-sm/4" htmlFor={`${id}-${goal.id}`}>
                        {goal.label}
                      </Label>
                      <span
                        className="text-muted-foreground text-xs"
                        id={`${id}-${goal.id}-hint`}
                      >
                        {labels.needs.replace(
                          '{amount}',
                          written(goal.remainingCents),
                        )}
                        {result ? ` · ${result}` : null}
                      </span>
                    </div>
                    <NumberField
                      format={{ currency, style: 'currency' }}
                      id={`${id}-${goal.id}`}
                      locale={locale}
                      max={goal.remainingCents / 100}
                      min={0}
                      onValueChange={(next) =>
                        setShares((current) => ({
                          ...current,
                          [goal.id]: Math.round((next ?? 0) * 100),
                        }))
                      }
                      value={(shares[goal.id] ?? 0) / 100}
                    >
                      <NumberFieldGroup>
                        <NumberFieldInput
                          aria-describedby={`${id}-${goal.id}-hint`}
                          className="text-end"
                        />
                      </NumberFieldGroup>
                    </NumberField>
                  </li>
                )
              })}
            </ul>
            {left < 0 ? (
              <DialogNote tone="warning">
                {labels.over.replace('{amount}', written(-left))}
              </DialogNote>
            ) : (
              <p
                className="flex justify-between gap-4 border-t pt-3 text-sm"
                role="status"
              >
                <span className="text-muted-foreground">{labels.cushion}</span>
                <span className="font-medium tabular-nums">
                  {written(left)}
                </span>
              </p>
            )}
          </DialogSection>
        )
      }}
    </RecordDialogForm>
  )
}
