import { defaultPropertyLabels } from '@tc96/ui/patterns/properties/core'
import { PersonProperty } from '@tc96/ui/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { Switch } from '@tc96/ui/switch'
import type { LegalRecordDialogRow } from './contexts/definition'
import { LegalRecordCreatable } from './legal-record-creatable'
import { formatLegalRecordNumber } from './number'
import type { LegalRecordDialogCatalogs } from './options'
import type {
  LegalRecordDialogLabels,
  LegalRecordDialogPerson,
  LegalRecordDialogValue,
} from './types'
import { legalRecordDialogVariants } from './variants'

interface LegalRecordControlProps {
  catalogs: LegalRecordDialogCatalogs
  labels: LegalRecordDialogLabels
  numberValid: boolean
  onChange: (value: LegalRecordDialogValue) => void
  row: LegalRecordDialogRow
  value: LegalRecordDialogValue
}

/** Renders the control of one row of the legal record form (text, select, creatable, date, person or toggle) from its row definition. Internal to `LegalRecordDialog`. */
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
          <span className={legalRecordDialogVariants({ part: 'hint' })}>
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
        options={options as readonly LegalRecordDialogPerson[]}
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
