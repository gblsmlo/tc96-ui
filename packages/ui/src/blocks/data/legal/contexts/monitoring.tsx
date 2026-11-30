import {
  ArrowClockwiseIcon,
  BellIcon,
  BuildingsIcon,
  CircleHalfTiltIcon,
  ClockCounterClockwiseIcon,
  HashIcon,
  ListBulletsIcon,
  UserIcon,
  UsersIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import {
  LegalDateField,
  LegalNumberField,
  LegalOwnerField,
  LegalPeopleField,
  LegalStageField,
  LegalTextField,
} from '../legal-fields'
import {
  legalMonitoringStateAppearance,
  legalMonitoringStates,
} from '../legal-options'
import type {
  LegalMonitoring,
  LegalMonitoringColumnId,
  LegalMonitoringSort,
  LegalMonitoringView,
} from '../types'
import {
  type LegalDefinition,
  type LegalStageOption,
  legalField,
  legalFixedStages,
} from './definition'

const field = legalField<LegalMonitoring>

const stagesForMonitoring = (
  item: LegalMonitoring,
  stages: readonly LegalStageOption[],
) => stages.filter((stage) => stage.id !== 'failed' || item.state === 'failed')

export const legalMonitoringColumns: readonly LegalMonitoringColumnId[] = [
  'title',
  'number',
  'state',
  'lastChecked',
  'clients',
  'owner',
  'court',
  'retryAt',
  'lastError',
  'lastMovement',
  'unread',
]

export const legalMonitoringViews: readonly LegalMonitoringView[] = [
  'all',
  'failed',
  'unread',
]

export const legalMonitoringDefinition: LegalDefinition<
  LegalMonitoring,
  LegalMonitoringColumnId,
  LegalMonitoringView,
  LegalMonitoringSort
> = {
  columns: legalMonitoringColumns,
  context: 'monitoring',
  defaultVisibleColumns: [
    'title',
    'number',
    'state',
    'lastChecked',
    'clients',
    'owner',
  ],
  fields: {
    clients: field(
      UsersIcon,
      200,
      (item) => item.clients,
      (item, _, label) => (
        <LegalPeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    court: field(
      BuildingsIcon,
      140,
      (item) => item.court,
      (item) => <LegalTextField value={item.court} />,
    ),
    lastChecked: field(
      ClockCounterClockwiseIcon,
      190,
      (item) => item.lastCheckedAt,
      (item, context, label) => (
        <LegalDateField
          context={context}
          label={label}
          value={item.lastCheckedAt}
          withTime
        />
      ),
    ),
    lastError: field(
      WarningCircleIcon,
      300,
      (item) => item.lastError,
      (item) => <LegalTextField value={item.lastError} />,
    ),
    lastMovement: field(
      ListBulletsIcon,
      260,
      (item) => item.lastMovement,
      (item) => <LegalTextField value={item.lastMovement} />,
    ),
    number: field(
      HashIcon,
      260,
      (item) => item.number,
      (item, context, label) => (
        <LegalNumberField context={context} label={label} value={item.number} />
      ),
      { interactive: true },
    ),
    owner: field(
      UserIcon,
      190,
      (item) => item.ownerId,
      (item, context, label) => (
        <LegalOwnerField
          context={context}
          label={label}
          record={item}
          value={item.ownerId}
        />
      ),
      { interactive: true, skeleton: 'avatar' },
    ),
    retryAt: field(
      ArrowClockwiseIcon,
      190,
      (item) => item.retryAt,
      (item, context, label) => (
        <LegalDateField
          context={context}
          label={label}
          value={item.retryAt}
          withTime
        />
      ),
    ),
    state: field(
      CircleHalfTiltIcon,
      170,
      (item) => item.state,
      (item, context, label) => (
        <LegalStageField
          context={context}
          label={label}
          options={stagesForMonitoring(item, context.stages)}
          record={item}
          value={item.state}
        />
      ),
      { interactive: true },
    ),
    unread: field(
      BellIcon,
      120,
      (item) => item.unreadMovements,
      (item) => <LegalTextField value={item.unreadMovements || null} />,
    ),
  },
  getOwnerId: (item) => item.ownerId,
  getStageId: (item) => item.state,
  labels: (labels) => labels.contexts.monitoring,
  settingsColumns: [
    'number',
    'court',
    'state',
    'lastChecked',
    'retryAt',
    'lastError',
    'lastMovement',
    'unread',
    'clients',
    'owner',
  ],
  sorts: ['lastChecked', 'title'],
  stageColumn: 'state',
  stages: ({ labels }) =>
    legalFixedStages(
      legalMonitoringStates,
      labels.monitoringStates,
      legalMonitoringStateAppearance,
    ),
  stagesForRecord: stagesForMonitoring,
  views: legalMonitoringViews,
}
