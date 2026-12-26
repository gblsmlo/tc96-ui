'use client'

import {
  defaultDateLocale,
  formatDate,
  parseDayOrInstant,
  parseIsoDate,
} from '@tc96/core/helpers/date'
import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
} from '@tc96/patterns/record-dialog/core'
import { DialogSection } from '../../shared/record-dialog/dialog-section'
import { defaultRecordDialogProjects2Labels } from './labels'
import {
  type RecordDialogProjects2Schema,
  recordDialogProjects2Schema,
} from './record-dialog-projects-2-schema-ui'
import type { RecordDialogProjects2Props } from './types'

const dayMs = 86_400_000

type DateValues = Readonly<{ targetOn?: string | null }>

function daysBetween(from: string, to: string | null | undefined) {
  const start = parseIsoDate(from)
  const end = parseIsoDate(to?.slice(0, 10))
  if (!start || !end) return null
  return Math.round((end.getTime() - start.getTime()) / dayMs)
}

/** The dialog that asks to move the target date of a project: the new date, the reason and who approves, and under them how much it moves, how often it already moved and what moves together. It never saves and never fetches: `onCreate` receives the values. */
export function RecordDialogProjects2<
  S extends RecordDialogDefinition = RecordDialogProjects2Schema,
>({
  affected = [],
  currentOn,
  labels: labelsProp,
  locale = defaultDateLocale,
  moves = 0,
  schema,
  validate,
  ...props
}: Readonly<RecordDialogProjects2Props<S>>) {
  const labels = { ...defaultRecordDialogProjects2Labels, ...labelsProp }
  const plural = new Intl.PluralRules(locale)
  const counted = (
    forms: Readonly<{ one: string; other: string }>,
    count: number,
  ) =>
    forms[plural.select(count) === 'one' ? 'one' : 'other'].replace(
      '{count}',
      String(count),
    )
  const current = parseDayOrInstant(currentOn)

  return (
    <RecordDialogForm
      {...props}
      layout="row"
      locale={locale}
      schema={(schema ?? recordDialogProjects2Schema) as unknown as S}
      validate={
        ((values) => {
          const own =
            daysBetween(currentOn, (values as DateValues).targetOn) === 0
              ? { targetOn: labels.same }
              : null
          const messages = { ...own, ...validate?.(values) }
          return Object.keys(messages).length ? messages : null
        }) as RecordDialogFormProps<S>['validate']
      }
    >
      {(values) => {
        const days = daysBetween(currentOn, (values as DateValues).targetOn)
        return (
          <DialogSection title={labels.result}>
            <div className="grid gap-1">
              {days ? (
                <p className="font-medium text-lg tabular-nums" role="status">
                  {counted(
                    days > 0 ? labels.later : labels.earlier,
                    Math.abs(days),
                  )}
                </p>
              ) : null}
              <p className="flex flex-wrap gap-x-3 text-muted-foreground text-sm">
                {current ? (
                  <span>
                    {labels.current.replace(
                      '{date}',
                      formatDate(current, 'date', { locale }),
                    )}
                  </span>
                ) : null}
                {moves > 0 ? <span>{counted(labels.moves, moves)}</span> : null}
              </p>
            </div>
            {affected.length ? (
              <div className="grid gap-1.5 text-sm">
                <p className="text-muted-foreground">{labels.affected}</p>
                <ul className="grid gap-1.5">
                  {affected.map((item) => (
                    <li className="flex justify-between gap-x-4" key={item.id}>
                      <span>{item.label}</span>
                      <span className="text-end text-muted-foreground">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </DialogSection>
        )
      }}
    </RecordDialogForm>
  )
}
