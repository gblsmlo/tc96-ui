import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { type ReactNode, useId } from 'react'
import type {
  FinanceRecordDialogFormDefinition,
  FinanceRecordDialogRow,
} from './contexts/definition'
import { FinanceRecordControl } from './finance-record-controls'
import { financeRecordFieldText } from './labels'
import type {
  FinanceRecordCatalogs,
  FinanceRecordDraft,
  FinanceRecordDraftValue,
  FinanceRecordFormat,
} from './options'
import { financeRecordRows } from './rules'
import type {
  FinanceRecordDialogFieldLabelId,
  FinanceRecordDialogIssue,
  FinanceRecordDialogLabels,
} from './types'
import { financeRecordDialogVariants } from './variants'
import { financeRecordFieldIcons } from './vocabulary'

interface FinanceRecordSectionsProps {
  catalogs: FinanceRecordCatalogs
  definition: FinanceRecordDialogFormDefinition
  emptyCatalogs?: Readonly<Record<string, ReactNode>>
  format: FinanceRecordFormat
  issueOf: (row: FinanceRecordDialogRow) => FinanceRecordDialogIssue | null
  labels: FinanceRecordDialogLabels
  leading?: {
    onChange: (value: FinanceRecordDraftValue) => void
    row: FinanceRecordDialogRow
    value: FinanceRecordDraftValue
  }
  locks?: Readonly<Record<string, string>>
  onChange: (id: string, value: FinanceRecordDraftValue) => void
  values: FinanceRecordDraft
}

export function FinanceRecordSections({
  catalogs,
  definition,
  emptyCatalogs,
  format,
  issueOf,
  labels,
  leading,
  locks,
  onChange,
  values,
}: Readonly<FinanceRecordSectionsProps>) {
  const issueId = useId()

  const row = (
    item: FinanceRecordDialogRow,
    own?: Pick<NonNullable<typeof leading>, 'onChange' | 'value'>,
  ) => {
    const issue = issueOf(item)
    const messageId = `${issueId}-${item.id}`
    const labelId = item.labelId ?? (item.id as FinanceRecordDialogFieldLabelId)
    const text = financeRecordFieldText(
      labels,
      item.alternateLabel?.when(values) ? item.alternateLabel.id : labelId,
    )
    const Icon = financeRecordFieldIcons[labelId]

    const hint =
      item.control === 'select' &&
      item.catalog &&
      (catalogs[item.catalog]?.length ?? 0) === 0
        ? emptyCatalogs?.[item.catalog]
        : undefined

    const control = hint ?? (
      <FinanceRecordControl
        catalogs={catalogs}
        format={format}
        labels={labels}
        lock={locks?.[item.id]}
        onChange={(value) =>
          own ? own.onChange(value) : onChange(item.id, value)
        }
        row={item}
        text={text}
        value={own ? own.value : (values[item.id] ?? null)}
      />
    )

    return (
      <RecordGroupRow
        key={item.id}
        label={text.label}
        leading={<Icon aria-hidden />}
      >
        <fieldset
          aria-describedby={issue ? messageId : undefined}
          aria-invalid={issue ? true : undefined}
          className="min-w-0 border-0 p-0"
        >
          <legend className="sr-only">{text.label}</legend>
          {control}
          {issue ? (
            <span
              className={financeRecordDialogVariants({ part: 'issue' })}
              id={messageId}
              role="alert"
            >
              {labels.issues[issue]}
            </span>
          ) : null}
        </fieldset>
      </RecordGroupRow>
    )
  }

  return (
    <RecordGroup collapsible={false}>
      {leading ? row(leading.row, leading) : null}
      {financeRecordRows(definition, values).map((item) => row(item))}
    </RecordGroup>
  )
}
