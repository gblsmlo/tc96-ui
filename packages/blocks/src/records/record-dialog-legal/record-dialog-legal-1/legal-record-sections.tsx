import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@tc96/primitives/accordion'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { RecordGroup } from '@tc96/patterns/records/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/records/record-group/composition/record-group-row/record-group-row'
import type {
  RecordDialogLegal1Row,
  RecordDialogLegal1Section,
} from './legal-record-definition'
import { LegalRecordControl } from './legal-record-controls'
import { LegalRecordParties } from './legal-record-lookup'
import { isFilled, type RecordDialogLegal1Catalogs } from './options'
import type {
  RecordDialogLegal1FieldId,
  RecordDialogLegal1Labels,
  RecordDialogLegal1Value,
  RecordDialogLegal1Values,
} from './types'
import { recordDialogLegal1Variants } from './variants'

const statusTypes = {
  done: 'success',
  pending: 'plan',
  progress: 'run',
} as const

const visibleRows = (
  section: RecordDialogLegal1Section,
  values: RecordDialogLegal1Values,
) =>
  section.rows.filter(
    (row) => !row.visibleWith || isFilled(values, row.visibleWith),
  )

const sectionStatus = (
  section: RecordDialogLegal1Section,
  values: RecordDialogLegal1Values,
) => {
  const rows = visibleRows(section, values)
  const filled = section.custom
    ? Number(values.parties.length > 0)
    : rows.filter(({ id }) => isFilled(values, id)).length
  const total = section.custom ? 1 : rows.length
  if (filled === total) return 'done'
  if (filled > 0) return 'progress'
  return 'pending'
}

interface LegalRecordSectionsProps {
  catalogs: RecordDialogLegal1Catalogs
  labels: RecordDialogLegal1Labels
  numberValid: boolean
  onChange: (
    id: RecordDialogLegal1FieldId,
    value: RecordDialogLegal1Value,
  ) => void
  onPartiesChange: (parties: RecordDialogLegal1Values['parties']) => void
  sections: readonly RecordDialogLegal1Section[]
  values: RecordDialogLegal1Values
}

/** Renders the rows of the legal record form grouped in sections with `RecordGroup` and `RecordGroupRow`. Internal to `RecordDialogLegal1`. */
export function LegalRecordSections({
  catalogs,
  labels,
  numberValid,
  onChange,
  onPartiesChange,
  sections,
  values,
}: Readonly<LegalRecordSectionsProps>) {
  const row = (item: RecordDialogLegal1Row) => (
    <RecordGroupRow
      key={item.id}
      label={labels.fields[item.id].label}
      leading={<item.icon aria-hidden />}
    >
      <LegalRecordControl
        catalogs={catalogs}
        labels={labels}
        numberValid={numberValid}
        onChange={(value) => onChange(item.id, value)}
        row={item}
        value={values[item.id]}
      />
    </RecordGroupRow>
  )

  const content = (section: RecordDialogLegal1Section) =>
    section.custom ? (
      <div
        className={
          sections.length > 1
            ? recordDialogLegal1Variants({ part: 'group' })
            : undefined
        }
      >
        <LegalRecordParties
          catalogs={catalogs}
          labels={labels}
          onChange={onPartiesChange}
          parties={values.parties}
        />
      </div>
    ) : (
      <RecordGroup
        className={
          sections.length > 1
            ? recordDialogLegal1Variants({ part: 'group' })
            : undefined
        }
        collapsible={false}
      >
        {visibleRows(section, values).map(row)}
      </RecordGroup>
    )

  const [only] = sections
  if (sections.length === 1 && only) return content(only)

  const statusLabel = {
    done: labels.statusDone,
    pending: labels.statusPending,
    progress: labels.statusProgress,
  }

  return (
    <Accordion defaultValue={[sections[0]?.id]}>
      {sections.map((section) => {
        const text = labels.sections[section.id]
        const status = sectionStatus(section, values)

        return (
          <AccordionItem key={section.id} value={section.id}>
            <AccordionTrigger>
              <span className={recordDialogLegal1Variants()}>
                <IconFrame shape="rounded" size="sm">
                  <section.icon aria-hidden />
                </IconFrame>
                <span className={recordDialogLegal1Variants({ part: 'title' })}>
                  <span>{text.title}</span>
                  <span
                    className={recordDialogLegal1Variants({
                      part: 'description',
                    })}
                  >
                    {text.description}
                  </span>
                </span>
                <StatusBadge status={statusTypes[status]}>
                  {statusLabel[status]}
                </StatusBadge>
              </span>
            </AccordionTrigger>
            <AccordionPanel>{content(section)}</AccordionPanel>
          </AccordionItem>
        )
      })}
    </Accordion>
  )
}
