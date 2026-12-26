'use client'

import { formatAmount } from '@tc96/core/helpers/format'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { Label } from '@tc96/primitives/label'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@tc96/primitives/number-field'
import { useId, useState } from 'react'
import { ChoiceGroup } from '../../shared/record-dialog/choice-group'
import { DialogNote } from '../../shared/record-dialog/dialog-note'
import { DialogSection } from '../../shared/record-dialog/dialog-section'
import { splitByWeight } from '../../shared/record-dialog/finance-split'
import { defaultRecordDialogFinance9Labels } from './labels'
import type {
  RecordDialogFinance9Labels,
  RecordDialogFinance9Mode,
  RecordDialogFinance9Props,
} from './types'

type Amounts = Readonly<Record<string, number | null>>

function AgreementForm({
  currency = 'BRL',
  defaultMode = 'equal',
  labels,
  locale = 'en-US',
  onOpenChange,
  onSave,
  open,
  people,
}: Readonly<
  Omit<RecordDialogFinance9Props, 'labels'> & {
    labels: RecordDialogFinance9Labels
  }
>) {
  const fieldId = useId()
  const [mode, setMode] = useState<RecordDialogFinance9Mode>(defaultMode)
  const [incomes, setIncomes] = useState<Amounts>(() =>
    Object.fromEntries(
      people.map((person) => [person.id, person.incomeCents ?? null]),
    ),
  )
  const [custom, setCustom] = useState<Amounts>(() => {
    const equal = splitByWeight(
      100,
      people.map(() => 1),
    )
    return Object.fromEntries(
      people.map((person, index) => [
        person.id,
        person.percent ?? equal[index] ?? 0,
      ]),
    )
  })
  const [failed, setFailed] = useState(false)
  const total = people.reduce((sum, { id }) => sum + (custom[id] ?? 0), 0)
  const missing = mode === 'custom' ? 100 - total : 0
  const answered =
    mode !== 'income' || people.every(({ id }) => (incomes[id] ?? 0) > 0)
  const percents =
    answered && missing === 0
      ? splitByWeight(
          100,
          people.map(({ id }) =>
            mode === 'equal'
              ? 1
              : ((mode === 'income' ? incomes : custom)[id] ?? 0),
          ),
        )
      : null
  const written = (amount: number) =>
    formatAmount(amount, { currency, locale, maximumFractionDigits: 0 })
  const writtenPercent = (percent: number) =>
    formatAmount(percent / 100, {
      locale,
      maximumFractionDigits: 0,
      style: 'percent',
    })

  async function save() {
    if (!percents) return false
    setFailed(false)
    const saved = await Promise.resolve()
      .then(() =>
        onSave({
          mode,
          percents: Object.fromEntries(
            people.map(({ id }, index) => [id, percents[index] ?? 0]),
          ),
        }),
      )
      .catch(() => false)
    setFailed(!saved)
    return saved
  }

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
      description={labels.description}
      errorMessage={failed ? labels.error : undefined}
      onOpenChange={onOpenChange}
      onSubmit={save}
      open={open}
      size="small"
      submitDisabled={!percents}
      submitLabel={labels.submit}
      submittingLabel={labels.submitting}
      title={labels.title}
    >
      <div className="grid gap-4 pt-4">
        <ChoiceGroup
          autoFocus
          label={labels.question}
          onValueChange={setMode}
          options={[
            { id: 'equal', label: labels.equal },
            { id: 'income', label: labels.income },
            { id: 'custom', label: labels.custom },
          ]}
          value={mode}
        />
        {mode === 'equal' ? null : (
          <div className="grid gap-2">
            {people.map(({ id, label }) => (
              <div className="flex items-center justify-between gap-4" key={id}>
                <Label className="min-w-0" htmlFor={`${fieldId}-${id}`}>
                  {(mode === 'income'
                    ? labels.incomeOf
                    : labels.percentOf
                  ).replace('{name}', label)}
                </Label>
                <NumberField
                  className="w-36 shrink-0"
                  format={
                    mode === 'income'
                      ? {
                          currency,
                          maximumFractionDigits: 0,
                          style: 'currency',
                        }
                      : { maximumFractionDigits: 0, style: 'percent' }
                  }
                  id={`${fieldId}-${id}`}
                  key={mode}
                  locale={locale}
                  min={0}
                  onValueChange={(value) => {
                    const next = value === null ? null : Math.round(value * 100)
                    const update = (all: Amounts) => ({ ...all, [id]: next })
                    if (mode === 'income') setIncomes(update)
                    else setCustom(update)
                  }}
                  step={mode === 'income' ? 100 : 0.05}
                  value={
                    ((mode === 'income' ? incomes : custom)[id] ?? null) ===
                    null
                      ? null
                      : ((mode === 'income' ? incomes : custom)[id] ?? 0) / 100
                  }
                >
                  <NumberFieldGroup>
                    <NumberFieldInput className="text-end" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
            ))}
          </div>
        )}
        {missing === 0 ? null : (
          <DialogNote tone="warning">
            {(missing > 0 ? labels.missing : labels.over).replace(
              '{percent}',
              writtenPercent(Math.abs(missing)),
            )}
          </DialogNote>
        )}
        {percents ? (
          <DialogSection
            title={labels.result.replace('{amount}', written(100))}
          >
            <ul
              className="flex min-h-40 flex-col gap-1"
              data-slot="house-parts"
            >
              {people.map(({ id, label }, index) => (
                <li
                  className="flex min-h-11 basis-0 items-center justify-between gap-4 rounded-lg bg-secondary px-4 text-secondary-foreground text-sm"
                  key={id}
                  style={{ flexGrow: percents[index] ?? 0 }}
                >
                  <span className="min-w-0 truncate font-medium">{label}</span>
                  <span className="shrink-0 tabular-nums">
                    {written(percents[index] ?? 0)}
                  </span>
                </li>
              ))}
            </ul>
          </DialogSection>
        ) : null}
      </div>
    </RecordDialog>
  )
}

/** The dialog where a house agrees on how to split its expenses: equally, by income or by parts the people set, with what each one pays of every hundred. It never saves and never fetches: `onSave` receives the way and the percents, never the incomes. */
export function RecordDialogFinance9({
  labels,
  open,
  ...props
}: Readonly<RecordDialogFinance9Props>) {
  return (
    <AgreementForm
      {...props}
      key={open ? 'open' : 'closed'}
      labels={{ ...defaultRecordDialogFinance9Labels, ...labels }}
      open={open}
    />
  )
}
