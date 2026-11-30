import {
  AddressBookIcon,
  CalendarBlankIcon,
  CircleHalfTiltIcon,
  FileTextIcon,
  GavelIcon,
  IdentificationCardIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  Legal1DateField,
  Legal1OwnerField,
  Legal1StageField,
  Legal1TextField,
} from '../legal-1-fields'
import {
  legal1ClientStatusAppearance,
  legal1ClientStatuses,
} from '../legal-1-options'
import type {
  Legal1Client,
  Legal1ClientColumnId,
  Legal1ClientSort,
  Legal1ClientView,
} from '../types'
import {
  type Legal1Definition,
  legal1Field,
  legal1FixedStages,
} from './definition'

const field = legal1Field<Legal1Client>

export const legal1ClientColumns: readonly Legal1ClientColumnId[] = [
  'title',
  'status',
  'owner',
  'kind',
  'contact',
  'cases',
  'contracts',
  'since',
]

export const legal1ClientViews: readonly Legal1ClientView[] = [
  'all',
  'company',
  'person',
]

export const legal1ClientDefinition: Legal1Definition<
  Legal1Client,
  Legal1ClientColumnId,
  Legal1ClientView,
  Legal1ClientSort
> = {
  columns: legal1ClientColumns,
  context: 'clients',
  defaultVisibleColumns: ['title', 'status', 'owner'],
  fields: {
    cases: field(
      GavelIcon,
      140,
      (item) => item.activeCases,
      (item) => <span className="tabular-nums">{item.activeCases}</span>,
    ),
    contact: field(
      AddressBookIcon,
      240,
      (item) => item.contact?.name ?? null,
      (item) =>
        item.contact ? (
          <span className="grid min-w-0">
            <span className="truncate">{item.contact.name}</span>
            <span className="truncate text-muted-foreground">
              {item.contact.email}
            </span>
          </span>
        ) : null,
    ),
    contracts: field(
      FileTextIcon,
      120,
      (item) => item.contracts,
      (item) => <span className="tabular-nums">{item.contracts}</span>,
    ),
    kind: field(
      IdentificationCardIcon,
      160,
      (item) => item.kind,
      (item, { labels }) => (
        <Legal1TextField value={labels.clientKinds[item.kind]} />
      ),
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
    since: field(
      CalendarBlankIcon,
      150,
      (item) => item.clientSince,
      (item, context, label) => (
        <Legal1DateField
          context={context}
          label={label}
          value={item.clientSince}
        />
      ),
    ),
    status: field(
      CircleHalfTiltIcon,
      160,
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
  labels: (labels) => labels.contexts.clients,
  settingsColumns: [
    'kind',
    'status',
    'since',
    'cases',
    'contracts',
    'contact',
    'owner',
  ],
  sorts: ['title', 'since'],
  stageColumn: 'status',
  stages: ({ labels }) =>
    legal1FixedStages(
      legal1ClientStatuses,
      labels.clientStatuses,
      legal1ClientStatusAppearance,
    ),
  views: legal1ClientViews,
}
