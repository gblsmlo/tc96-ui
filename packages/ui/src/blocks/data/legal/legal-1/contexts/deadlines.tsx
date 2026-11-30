import {
  CalendarCheckIcon,
  CalendarXIcon,
  CircleHalfTiltIcon,
  GavelIcon,
  HashIcon,
  HourglassIcon,
  ListBulletsIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  Legal1DateField,
  Legal1NumberField,
  Legal1OwnerField,
  Legal1PeopleField,
  Legal1StageField,
  Legal1TextField,
  Legal1ToneTextField,
} from '../legal-1-fields'
import {
  legal1DeadlineStatusAppearance,
  legal1DeadlineStatuses,
} from '../legal-1-options'
import type {
  Legal1Deadline,
  Legal1DeadlineColumnId,
  Legal1DeadlineSort,
  Legal1DeadlineView,
} from '../types'
import {
  type Legal1Definition,
  legal1Field,
  legal1FixedStages,
} from './definition'

const field = legal1Field<Legal1Deadline>

export const legal1DeadlineColumns: readonly Legal1DeadlineColumnId[] = [
  'title',
  'lawsuit',
  'number',
  'status',
  'clients',
  'owner',
  'fatalDate',
  'internalDate',
  'daysLeft',
  'kind',
]

export const legal1DeadlineViews: readonly Legal1DeadlineView[] = [
  'mine',
  'overdue',
  'today',
  'week',
  'unassigned',
  'all',
  'proposed',
  'awaiting-closure',
]

export const legal1DeadlineDefinition: Legal1Definition<
  Legal1Deadline,
  Legal1DeadlineColumnId,
  Legal1DeadlineView,
  Legal1DeadlineSort
> = {
  columns: legal1DeadlineColumns,
  context: 'deadlines',
  defaultVisibleColumns: [
    'title',
    'lawsuit',
    'number',
    'status',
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
    daysLeft: field(
      HourglassIcon,
      130,
      (item) => item.daysLeft?.label ?? null,
      (item) => <Legal1ToneTextField value={item.daysLeft} />,
    ),
    fatalDate: field(
      CalendarXIcon,
      150,
      (item) => item.fatalDate,
      (item, context, label) => (
        <Legal1DateField
          context={context}
          label={label}
          value={item.fatalDate}
        />
      ),
    ),
    internalDate: field(
      CalendarCheckIcon,
      150,
      (item) => item.internalDate,
      (item, context, label) => (
        <Legal1DateField
          context={context}
          label={label}
          value={item.internalDate}
        />
      ),
    ),
    kind: field(
      ListBulletsIcon,
      160,
      (item) => item.kind,
      (item) => <Legal1TextField value={item.kind} />,
    ),
    lawsuit: field(
      GavelIcon,
      260,
      (item) => item.lawsuitTitle,
      (item) => <Legal1TextField value={item.lawsuitTitle} />,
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
    status: field(
      CircleHalfTiltIcon,
      170,
      (item) => item.status,
      (item, context, label) => (
        <Legal1StageField
          context={context}
          label={label}
          record={item}
          value={item.status}
        />
      ),
      { interactive: true },
    ),
  },
  getOwnerId: (item) => item.ownerId,
  getStageId: (item) => item.status,
  labels: (labels) => labels.contexts.deadlines,
  settingsColumns: [
    'lawsuit',
    'number',
    'kind',
    'status',
    'fatalDate',
    'internalDate',
    'daysLeft',
    'clients',
    'owner',
  ],
  sorts: ['fatalDate', 'internalDate'],
  stageColumn: 'status',
  stages: ({ labels }) =>
    legal1FixedStages(
      legal1DeadlineStatuses,
      labels.deadlineStatuses,
      legal1DeadlineStatusAppearance,
    ),
  views: legal1DeadlineViews,
}
