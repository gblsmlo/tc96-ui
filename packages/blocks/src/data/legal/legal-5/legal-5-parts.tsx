'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import {
  LegalAmountField,
  LegalClientsCell,
  LegalDateField,
  LegalKanbanCard,
  LegalNumberCell,
  LegalOwnerCell,
  LegalStageField,
  LegalTextField,
  LegalTitleCell,
} from '../shared/legal-cells'
import { legalContractStatuses } from '../shared/legal-options'
import {
  type LegalCellsOf,
  legalDefaultOptions,
  legalIcons,
  legalStageColumns,
  legalStageOptions,
} from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal5Definition } from './legal-5-definition'

const contractAppearance = defineStatusAppearance({
  draft: 'draft',
  expired: 'expired',
  review: 'in-review',
  signed: 'signed',
})

const cells = {
  title: LegalTitleCell,
  code: ({ labels, record, texts }) => (
    <LegalNumberCell
      labels={{ columns: { number: labels.columns.code } }}
      record={{ number: record.code }}
      texts={texts}
    />
  ),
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
        legalContractStatuses,
        labels.options.stage,
        contractAppearance,
      )}
      value={record.status}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  counterparty: ({ record }) => <LegalTextField value={record.counterparty} />,
  type: ({ record, texts }) => (
    <LegalTextField
      value={record.type ? texts.contractTypes[record.type] : null}
    />
  ),
  endsOn: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.endsOn}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.endsOn}
    />
  ),
  amount: ({ locale, options, record }) => (
    <LegalAmountField
      currency={options.currency}
      locale={locale}
      value={record.amountCents}
    />
  ),
} satisfies LegalCellsOf<typeof legal5Definition>

export const legal5Parts = defineCollectionParts<
  typeof legal5Definition,
  LegalPartsOptions
>(legal5Definition, {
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
