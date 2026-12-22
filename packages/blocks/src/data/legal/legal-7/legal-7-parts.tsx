'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import {
  LegalDateField,
  LegalKanbanCard,
  LegalOwnerCell,
  LegalStageField,
  LegalTextField,
  LegalTitleCell,
} from '../shared/legal-cells'
import { legalClientStatuses } from '../shared/legal-options'
import {
  type LegalCellsOf,
  legalDefaultOptions,
  legalIcons,
  legalStageColumns,
  legalStageOptions,
} from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal7Definition } from './legal-7-definition'

const clientAppearance = defineStatusAppearance({
  active: 'active',
  defaulting: 'defaulting',
  inactive: 'inactive',
  prospect: 'prospect',
})

const cells = {
  title: LegalTitleCell,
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
        legalClientStatuses,
        labels.options.stage,
        clientAppearance,
      )}
      value={record.status}
    />
  ),
  owner: LegalOwnerCell,
  kind: ({ record, texts }) => (
    <LegalTextField value={texts.clientKinds[record.kind]} />
  ),
  contact: ({ record }) =>
    record.contact ? (
      <span className="grid min-w-0">
        <span className="truncate">{record.contact.name}</span>
        <span className="truncate text-muted-foreground">
          {record.contact.email}
        </span>
      </span>
    ) : null,
  cases: ({ record }) => (
    <span className="tabular-nums">{record.activeCases}</span>
  ),
  contracts: ({ record }) => (
    <span className="tabular-nums">{record.contracts}</span>
  ),
  since: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.since}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.clientSince}
    />
  ),
} satisfies LegalCellsOf<typeof legal7Definition>

export const legal7Parts = defineCollectionParts<
  typeof legal7Definition,
  LegalPartsOptions
>(legal7Definition, {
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
