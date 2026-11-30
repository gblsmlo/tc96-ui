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
  LegalDateField,
  LegalOwnerField,
  LegalStageField,
  LegalTextField,
} from '../legal-fields'
import {
  legalClientStatusAppearance,
  legalClientStatuses,
} from '../legal-options'
import type {
  LegalClient,
  LegalClientColumnId,
  LegalClientSort,
  LegalClientView,
} from '../types'
import {
  type LegalDefinition,
  legalField,
  legalFixedStages,
} from './definition'

const field = legalField<LegalClient>

export const legalClientColumns: readonly LegalClientColumnId[] = [
  'title',
  'status',
  'owner',
  'kind',
  'contact',
  'cases',
  'contracts',
  'since',
]

export const legalClientViews: readonly LegalClientView[] = [
  'all',
  'company',
  'person',
]

export const legalClientDefinition: LegalDefinition<
  LegalClient,
  LegalClientColumnId,
  LegalClientView,
  LegalClientSort
> = {
  columns: legalClientColumns,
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
        <LegalTextField value={labels.clientKinds[item.kind]} />
      ),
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
    since: field(
      CalendarBlankIcon,
      150,
      (item) => item.clientSince,
      (item, context, label) => (
        <LegalDateField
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
    legalFixedStages(
      legalClientStatuses,
      labels.clientStatuses,
      legalClientStatusAppearance,
    ),
  views: legalClientViews,
}
