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
  LegalDateField,
  LegalNumberField,
  LegalOwnerField,
  LegalPeopleField,
  LegalStageField,
  LegalTextField,
  LegalToneTextField,
} from '../legal-fields'
import {
  legalDeadlineStatusAppearance,
  legalDeadlineStatuses,
} from '../legal-options'
import type {
  LegalDeadline,
  LegalDeadlineColumnId,
  LegalDeadlineSort,
  LegalDeadlineView,
} from '../types'
import {
  type LegalDefinition,
  legalField,
  legalFixedStages,
} from './definition'

const field = legalField<LegalDeadline>

export const legalDeadlineColumns: readonly LegalDeadlineColumnId[] = [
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

export const legalDeadlineViews: readonly LegalDeadlineView[] = [
  'mine',
  'overdue',
  'today',
  'week',
  'unassigned',
  'all',
  'proposed',
  'awaiting-closure',
]

export const legalDeadlineDefinition: LegalDefinition<
  LegalDeadline,
  LegalDeadlineColumnId,
  LegalDeadlineView,
  LegalDeadlineSort
> = {
  columns: legalDeadlineColumns,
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
        <LegalPeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    daysLeft: field(
      HourglassIcon,
      130,
      (item) => item.daysLeft?.label ?? null,
      (item) => <LegalToneTextField value={item.daysLeft} />,
    ),
    fatalDate: field(
      CalendarXIcon,
      150,
      (item) => item.fatalDate,
      (item, context, label) => (
        <LegalDateField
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
        <LegalDateField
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
      (item) => <LegalTextField value={item.kind} />,
    ),
    lawsuit: field(
      GavelIcon,
      260,
      (item) => item.lawsuitTitle,
      (item) => <LegalTextField value={item.lawsuitTitle} />,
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
    status: field(
      CircleHalfTiltIcon,
      170,
      (item) => item.status,
      (item, context, label) => (
        <LegalStageField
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
    legalFixedStages(
      legalDeadlineStatuses,
      labels.deadlineStatuses,
      legalDeadlineStatusAppearance,
    ),
  views: legalDeadlineViews,
}
