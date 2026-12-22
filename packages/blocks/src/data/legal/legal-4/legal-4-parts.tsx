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
} from '../shared/legal-cells'
import {
  legalMonitoringStates,
  legalMonitoringTakesState,
} from '../shared/legal-options'
import {
  type LegalCellsOf,
  legalDefaultOptions,
  legalIcons,
  legalStageColumns,
  legalStageOptions,
} from '../shared/legal-parts-base'
import type { LegalPartsOptions } from '../shared/types'
import { legal4Definition } from './legal-4-definition'

const monitoringAppearance = defineStatusAppearance({
  active: 'active',
  failed: 'failed',
  off: 'off',
})

const cells = {
  title: LegalTitleCell,
  number: LegalNumberCell,
  state: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.state}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'state', id: record.id, type: 'edit', value })
      }
      options={legalStageOptions(
        legalMonitoringStates,
        labels.options.stage,
        monitoringAppearance,
      ).filter((option) => legalMonitoringTakesState(record, option.id))}
      value={record.state}
    />
  ),
  lastChecked: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.lastChecked}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.lastCheckedAt}
      withTime
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  court: ({ record }) => <LegalTextField value={record.court} />,
  retryAt: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.retryAt}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.retryAt}
      withTime
    />
  ),
  lastError: ({ record }) => <LegalTextField value={record.lastError} />,
  lastMovement: ({ record }) => <LegalTextField value={record.lastMovement} />,
  unread: ({ record }) => (
    <LegalTextField value={record.unreadMovements || null} />
  ),
} satisfies LegalCellsOf<typeof legal4Definition>

export const legal4Parts = defineCollectionParts<
  typeof legal4Definition,
  LegalPartsOptions
>(legal4Definition, {
  cells,
  icons: legalIcons,
  options: legalDefaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={cells}
        groupColumns={legalStageColumns('state')}
      />
    ),
  },
})
