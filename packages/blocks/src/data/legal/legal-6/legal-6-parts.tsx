'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import {
  LegalAmountField,
  LegalClientsCell,
  LegalKanbanCard,
  LegalOwnerCell,
  LegalStageField,
  LegalTextField,
  LegalTitleCell,
} from '../shared/legal-cells'
import { legalFeeStatuses } from '../shared/legal-options'
import {
  type LegalCellsOf,
  legalDefaultOptions,
  legalIcons,
  legalStageColumns,
  legalStageOptions,
} from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal6Definition } from './legal-6-definition'

const feeAppearance = defineStatusAppearance({
  active: 'active',
  closed: 'closed',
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
        legalFeeStatuses,
        labels.options.stage,
        feeAppearance,
      )}
      value={record.status}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  billingModel: ({ record, texts }) => (
    <LegalTextField
      value={
        record.billingModel ? texts.billingModels[record.billingModel] : null
      }
    />
  ),
  amount: ({ locale, options, record }) => (
    <LegalAmountField
      currency={options.currency}
      locale={locale}
      value={record.amountCents}
    />
  ),
} satisfies LegalCellsOf<typeof legal6Definition>

export const legal6Parts = defineCollectionParts<
  typeof legal6Definition,
  LegalPartsOptions
>(legal6Definition, {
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
