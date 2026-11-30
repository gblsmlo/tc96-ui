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
  Legal1DateField,
  Legal1NumberField,
  Legal1OwnerField,
  Legal1PeopleField,
  Legal1StageField,
  Legal1TextField,
} from '../legal-1-fields'
import {
  legal1MonitoringStateAppearance,
  legal1MonitoringStates,
} from '../legal-1-options'
import type {
  Legal1Monitoring,
  Legal1MonitoringColumnId,
  Legal1MonitoringSort,
  Legal1MonitoringView,
} from '../types'
import {
  type Legal1Definition,
  type Legal1StageOption,
  legal1Field,
  legal1FixedStages,
} from './definition'

const field = legal1Field<Legal1Monitoring>

const stagesForMonitoring = (
  item: Legal1Monitoring,
  stages: readonly Legal1StageOption[],
) => stages.filter((stage) => stage.id !== 'failed' || item.state === 'failed')

export const legal1MonitoringColumns: readonly Legal1MonitoringColumnId[] = [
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

export const legal1MonitoringViews: readonly Legal1MonitoringView[] = [
  'all',
  'failed',
  'unread',
]

export const legal1MonitoringDefinition: Legal1Definition<
  Legal1Monitoring,
  Legal1MonitoringColumnId,
  Legal1MonitoringView,
  Legal1MonitoringSort
> = {
  columns: legal1MonitoringColumns,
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
        <Legal1PeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    court: field(
      BuildingsIcon,
      140,
      (item) => item.court,
      (item) => <Legal1TextField value={item.court} />,
    ),
    lastChecked: field(
      ClockCounterClockwiseIcon,
      190,
      (item) => item.lastCheckedAt,
      (item, context, label) => (
        <Legal1DateField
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
      (item) => <Legal1TextField value={item.lastError} />,
    ),
    lastMovement: field(
      ListBulletsIcon,
      260,
      (item) => item.lastMovement,
      (item) => <Legal1TextField value={item.lastMovement} />,
    ),
    number: field(
      HashIcon,
      260,
      (item) => item.number,
      (item, context, label) => (
        <Legal1NumberField
          context={context}
          label={label}
          value={item.number}
        />
      ),
      { interactive: true },
    ),
    owner: field(
      UserIcon,
      190,
      (item) => item.ownerId,
      (item, context, label) => (
        <Legal1OwnerField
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
        <Legal1DateField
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
        <Legal1StageField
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
      (item) => <Legal1TextField value={item.unreadMovements || null} />,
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
    legal1FixedStages(
      legal1MonitoringStates,
      labels.monitoringStates,
      legal1MonitoringStateAppearance,
    ),
  stagesForRecord: stagesForMonitoring,
  views: legal1MonitoringViews,
}
