import { defaultPropertyLabels } from '@tc96/patterns/properties/core'
import { PersonProperty } from '@tc96/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { Switch } from '@tc96/primitives/switch'
import type { RecordDialogLegal1Row } from './legal-record-definition'
import { LegalRecordCreatable } from './legal-record-creatable'
import { formatLegalRecordNumber } from './number'
import type { RecordDialogLegal1Catalogs } from './options'
import type {
  RecordDialogLegal1Labels,
  RecordDialogLegal1Person,
  RecordDialogLegal1Value,
} from './types'
import { recordDialogLegal1Variants } from './variants'

interface LegalRecordControlProps {
  catalogs: RecordDialogLegal1Catalogs
  labels: RecordDialogLegal1Labels
  numberValid: boolean
  onChange: (value: RecordDialogLegal1Value) => void
  row: RecordDialogLegal1Row
  value: RecordDialogLegal1Value
}

/** Renders the control of one row of the legal record form (text, select, creatable, date, person or toggle) from its row definition. Internal to `RecordDialogLegal1`. */
export function LegalRecordControl({
  catalogs,
  labels,
  numberValid,
  onChange,
  row,
  value,
}: Readonly<LegalRecordControlProps>) {
  const text = labels.fields[row.id]
  const single = typeof value === 'string' ? value : null
  const options = row.catalog ? catalogs[row.catalog] : []

  if (row.control === 'toggle') {
    const locked = row.needsValidNumber === true && !numberValid
    return (
      <>
        <Switch
          aria-label={text.label}
          checked={value === true && !locked}
          disabled={locked}
          onCheckedChange={onChange}
        />
        {locked ? (
          <span className={recordDialogLegal1Variants({ part: 'hint' })}>
            {labels.monitorHint}
          </span>
        ) : null}
      </>
    )
  }
  if (row.control === 'creatable')
    return (
      <LegalRecordCreatable
        ariaLabel={text.label}
        icon={row.icon}
        items={options as readonly string[]}
        labels={labels.creatable}
        onValueChange={onChange}
        placeholder={text.fallback}
        value={single}
      />
    )
  if (row.control === 'person')
    return (
      <PersonProperty
        ariaLabel={text.label}
        onValueChange={onChange}
        options={options as readonly RecordDialogLegal1Person[]}
        placeholder={text.fallback}
        value={single}
        variant="plain"
      />
    )
  if (row.control === 'select')
    return (
      <SelectProperty
        ariaLabel={text.label}
        onValueChange={onChange}
        options={options as never}
        placeholder={text.fallback}
        value={single}
        variant="plain"
      />
    )
  return (
    <TextProperty
      ariaLabel={text.label}
      editing="inline"
      labels={{ ...defaultPropertyLabels.text, fallback: text.fallback }}
      onCommit={(next) =>
        onChange(row.mask && next ? formatLegalRecordNumber(next) : next)
      }
      value={single}
      variant="plain"
    />
  )
}
