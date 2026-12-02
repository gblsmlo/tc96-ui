import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import {
  FinanceRecordControl,
  FinanceRecordMoney,
} from './finance-record-controls'
import type { FinanceRecordFormat } from './options'
import type {
  FinanceRecordDialogLabels,
  FinanceRecordDialogSchedule,
} from './types'
import { financeRecordDialogVariants } from './variants'
import { financeRecordFieldIcons } from './vocabulary'

interface FinanceRecordScheduleProps {
  format: FinanceRecordFormat
  labels: FinanceRecordDialogLabels
  schedule: FinanceRecordDialogSchedule
}

export function FinanceRecordSchedule({
  format,
  labels,
  schedule,
}: Readonly<FinanceRecordScheduleProps>) {
  const text = labels.schedule
  const patchRow = (
    index: number,
    next: Partial<(typeof schedule.rows)[number]>,
  ) =>
    schedule.onRowsChange(
      schedule.rows.map((row, at) =>
        at === index ? { ...row, ...next } : row,
      ),
    )

  return (
    <section
      aria-label={text.heading}
      className={financeRecordDialogVariants({ part: 'division' })}
    >
      <h3 className={financeRecordDialogVariants({ part: 'optionTitle' })}>
        {text.heading}
      </h3>
      <RecordGroupRow
        label={labels.fields.firstDueOn.label}
        leading={<financeRecordFieldIcons.firstDueOn aria-hidden />}
      >
        <FinanceRecordControl
          catalogs={{}}
          format={format}
          labels={labels}
          onChange={(value) =>
            schedule.onTermsChange({ dueOn: String(value ?? '') })
          }
          row={{ control: 'date', id: 'firstDueOn' }}
          text={labels.fields.firstDueOn}
          value={schedule.dueOn}
        />
      </RecordGroupRow>
      <RecordGroupRow
        label={labels.fields.installments.label}
        leading={<financeRecordFieldIcons.installments aria-hidden />}
      >
        <FinanceRecordControl
          catalogs={{}}
          format={format}
          labels={labels}
          onChange={(value) =>
            schedule.onTermsChange({
              installments: typeof value === 'number' ? value : null,
            })
          }
          row={{ control: 'integer', id: 'installments' }}
          text={labels.fields.installments}
          value={schedule.installments}
        />
      </RecordGroupRow>
      {schedule.notice ? (
        <output className={financeRecordDialogVariants({ part: 'hint' })}>
          {schedule.notice}
        </output>
      ) : null}
      {schedule.rows.length > 0 ? (
        <ol className={financeRecordDialogVariants({ part: 'divisionLines' })}>
          {schedule.rows.map((row, index) => {
            const position = index + 1
            return (
              <li
                className={financeRecordDialogVariants({
                  part: 'divisionLine',
                })}
                key={`${position}-${schedule.rows.length}`}
              >
                <span>{position}</span>
                <span
                  className={financeRecordDialogVariants({
                    part: 'divisionValues',
                  })}
                >
                  <FinanceRecordControl
                    catalogs={{}}
                    format={format}
                    labels={labels}
                    onChange={(value) =>
                      patchRow(index, { dueOn: String(value ?? '') })
                    }
                    row={{ control: 'date', id: `dueOn-${position}` }}
                    text={{
                      fallback: labels.fields.dueOn.fallback,
                      label: text.rowDueOn(position),
                    }}
                    value={row.dueOn}
                  />
                  <FinanceRecordMoney
                    ariaLabel={text.rowAmount(position)}
                    fallback={labels.fields.amountCents.fallback}
                    format={format}
                    onChange={(amountCents) => patchRow(index, { amountCents })}
                    value={row.amountCents}
                  />
                </span>
              </li>
            )
          })}
        </ol>
      ) : null}
      {schedule.error ? (
        <span
          className={financeRecordDialogVariants({ part: 'issue' })}
          role="alert"
        >
          {schedule.error}
        </span>
      ) : null}
    </section>
  )
}
