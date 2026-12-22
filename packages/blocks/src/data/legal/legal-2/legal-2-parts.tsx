'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import {
  LegalClientsCell,
  LegalDateField,
  LegalKanbanCard,
  LegalNumberCell,
  LegalOwnerCell,
  LegalStageField,
  LegalTextField,
  LegalTitleCell,
  LegalToneTextField,
} from '../shared/legal-cells'
import { legalDeadlineStatuses } from '../shared/legal-options'
import {
  type LegalCellsOf,
  legalDefaultOptions,
  legalIcons,
  legalStageColumns,
  legalStageOptions,
} from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal2Definition } from './legal-2-definition'

const deadlineAppearance = defineStatusAppearance({
  cancelled: 'canceled',
  done: 'done',
  drafting: 'drafting',
  filed: 'filed',
  missed: 'lost',
  no_action: 'noAction',
  open: 'open',
  proposed: 'proposed',
})

const cells = {
  title: LegalTitleCell,
  lawsuit: ({ record }) => <LegalTextField value={record.lawsuitTitle} />,
  number: LegalNumberCell,
  status: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.status}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={legalStageOptions(
        legalDeadlineStatuses,
        labels.options.stage,
        deadlineAppearance,
      )}
      value={record.status}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  fatalDate: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.fatalDate}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.fatalDate}
    />
  ),
  internalDate: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.internalDate}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.internalDate}
    />
  ),
  daysLeft: ({ record }) => <LegalToneTextField value={record.daysLeft} />,
  kind: ({ record }) => <LegalTextField value={record.kind} />,
} satisfies LegalCellsOf<typeof legal2Definition>

export const legal2Parts = defineCollectionParts<
  typeof legal2Definition,
  LegalPartsOptions
>(legal2Definition, {
  cells,
  icons: legalIcons,
  options: legalDefaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={cells}
        groupColumns={legalStageColumns('status')}
      />
    ),
  },
})
