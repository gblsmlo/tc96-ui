'use client'

import { formatAmount } from '@tc96/core/helpers/format'
import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
} from '@tc96/patterns/record-dialog/core'
import { DialogNote } from '../../shared/record-dialog/dialog-note'
import { DialogSection } from '../../shared/record-dialog/dialog-section'
import { goalPlanByDate } from '../shared/goal-plan'
import { goalAmountFormat } from '../shared/goal-texts'
import { defaultRecordDialogGoals1Labels } from './labels'
import {
  type RecordDialogGoals1Schema,
  recordDialogGoals1Schema,
} from './record-dialog-goals-1-schema-ui'
import type { RecordDialogGoals1Props } from './types'

type GoalValues = Readonly<{
  endsOn?: string | null
  targetCents?: number | null
}>

function planOf(
  { endsOn, targetCents }: GoalValues,
  savedCents: number,
  today: string,
) {
  return targetCents && endsOn
    ? goalPlanByDate(Math.max(0, targetCents - savedCents), today, endsOn)
    : null
}

/** The dialog that creates a goal: its name, what it costs and by when, and under the fields how much to put aside in a month and whether that fits in the money usually free. It never saves and never fetches: `onCreate` receives the values, amounts in integer cents. */
export function RecordDialogGoals1<
  S extends RecordDialogDefinition = RecordDialogGoals1Schema,
>({
  currency = 'BRL',
  freeCents,
  labels: labelsProp,
  locale = 'en-US',
  savedCents = 0,
  schema,
  today,
  validate,
  ...props
}: Readonly<RecordDialogGoals1Props<S>>) {
  const labels = { ...defaultRecordDialogGoals1Labels, ...labelsProp }
  const written = (cents: number) =>
    formatAmount(cents / 100, goalAmountFormat(currency, locale))

  return (
    <RecordDialogForm
      {...props}
      layout="row"
      locale={locale}
      schema={(schema ?? recordDialogGoals1Schema) as unknown as S}
      today={today}
      validate={
        ((values) => {
          const { endsOn } = values as GoalValues
          const own =
            endsOn && !goalPlanByDate(1, today, endsOn)
              ? { endsOn: labels.past }
              : null
          const messages = { ...own, ...validate?.(values) }
          return Object.keys(messages).length ? messages : null
        }) as RecordDialogFormProps<S>['validate']
      }
    >
      {(values) => {
        const plan = planOf(values as GoalValues, savedCents, today)
        if (!plan) return null
        const missing =
          freeCents === undefined ? null : plan.monthlyCents - freeCents
        return (
          <DialogSection title={labels.result}>
            <p className="font-medium text-lg tabular-nums" role="status">
              {labels.answer
                .replace('{amount}', written(plan.monthlyCents))
                .replace('{count}', String(plan.months))}
            </p>
            {missing === null || freeCents === undefined ? null : (
              <DialogNote tone={missing > 0 ? 'warning' : 'neutral'}>
                {(missing > 0 ? labels.over : labels.fits)
                  .replace('{amount}', written(Math.abs(missing)))
                  .replace('{free}', written(freeCents))}
              </DialogNote>
            )}
            {savedCents > 0 ? (
              <p className="text-muted-foreground text-sm">
                {labels.saved.replace('{amount}', written(savedCents))}
              </p>
            ) : null}
          </DialogSection>
        )
      }}
    </RecordDialogForm>
  )
}
