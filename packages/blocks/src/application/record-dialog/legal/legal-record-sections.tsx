import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@tc96/primitives/accordion'
import { Badge } from '@tc96/primitives/badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/record-group/composition/record-group-row/record-group-row'
import type {
  LegalRecordDialogRow,
  LegalRecordDialogSection,
} from './contexts/definition'
import { LegalRecordControl } from './legal-record-controls'
import { LegalRecordParties } from './legal-record-lookup'
import { isFilled, type LegalRecordDialogCatalogs } from './options'
import type {
  LegalRecordDialogFieldId,
  LegalRecordDialogLabels,
  LegalRecordDialogValue,
  LegalRecordDialogValues,
} from './types'
import { legalRecordDialogVariants } from './variants'

const statusBadge = {
  done: 'success',
  pending: 'secondary',
  progress: 'info',
} as const

const visibleRows = (
  section: LegalRecordDialogSection,
  values: LegalRecordDialogValues,
) =>
  section.rows.filter(
    (row) => !row.visibleWith || isFilled(values, row.visibleWith),
  )

const sectionStatus = (
  section: LegalRecordDialogSection,
  values: LegalRecordDialogValues,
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
  catalogs: LegalRecordDialogCatalogs
  labels: LegalRecordDialogLabels
  numberValid: boolean
  onChange: (
    id: LegalRecordDialogFieldId,
    value: LegalRecordDialogValue,
  ) => void
  onPartiesChange: (parties: LegalRecordDialogValues['parties']) => void
  sections: readonly LegalRecordDialogSection[]
  values: LegalRecordDialogValues
}

/** Renders the rows of the legal record form grouped in sections with `RecordGroup` and `RecordGroupRow`. Internal to `LegalRecordDialog`. */
export function LegalRecordSections({
  catalogs,
  labels,
  numberValid,
  onChange,
  onPartiesChange,
  sections,
  values,
}: Readonly<LegalRecordSectionsProps>) {
  const row = (item: LegalRecordDialogRow) => (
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

  const content = (section: LegalRecordDialogSection) =>
    section.custom ? (
      <div
        className={
          sections.length > 1
            ? legalRecordDialogVariants({ part: 'group' })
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
            ? legalRecordDialogVariants({ part: 'group' })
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
              <span className={legalRecordDialogVariants()}>
                <IconFrame shape="rounded" size="sm">
                  <section.icon aria-hidden />
                </IconFrame>
                <span className={legalRecordDialogVariants({ part: 'title' })}>
                  <span>{text.title}</span>
                  <span
                    className={legalRecordDialogVariants({
                      part: 'description',
                    })}
                  >
                    {text.description}
                  </span>
                </span>
                <Badge variant={statusBadge[status]}>
                  {statusLabel[status]}
                </Badge>
              </span>
            </AccordionTrigger>
            <AccordionPanel>{content(section)}</AccordionPanel>
          </AccordionItem>
        )
      })}
    </Accordion>
  )
}
