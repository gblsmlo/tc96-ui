import {
  CalendarXIcon,
  CircleHalfTiltIcon,
  CurrencyCircleDollarIcon,
  HandshakeIcon,
  HashIcon,
  ListBulletsIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  Legal1AmountField,
  Legal1DateField,
  Legal1NumberField,
  Legal1OwnerField,
  Legal1PeopleField,
  Legal1StageField,
  Legal1TextField,
} from '../legal-1-fields'
import {
  legal1ContractStatusAppearance,
  legal1ContractStatuses,
} from '../legal-1-options'
import type {
  Legal1Contract,
  Legal1ContractColumnId,
  Legal1ContractSort,
  Legal1ContractView,
} from '../types'
import {
  type Legal1Definition,
  legal1Field,
  legal1FixedStages,
} from './definition'

const field = legal1Field<Legal1Contract>

export const legal1ContractColumns: readonly Legal1ContractColumnId[] = [
  'title',
  'code',
  'status',
  'clients',
  'owner',
  'counterparty',
  'type',
  'endsOn',
  'amount',
]

export const legal1ContractDefinition: Legal1Definition<
  Legal1Contract,
  Legal1ContractColumnId,
  Legal1ContractView,
  Legal1ContractSort
> = {
  columns: legal1ContractColumns,
  context: 'contracts',
  defaultVisibleColumns: ['title', 'code', 'status', 'clients', 'owner'],
  fields: {
    amount: field(
      CurrencyCircleDollarIcon,
      140,
      (item) => item.amountCents,
      (item, context) => (
        <Legal1AmountField context={context} value={item.amountCents} />
      ),
    ),
    clients: field(
      UsersIcon,
      200,
      (item) => item.clients,
      (item, _, label) => (
        <Legal1PeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    code: field(
      HashIcon,
      180,
      (item) => item.code,
      (item, context, label) => (
        <Legal1NumberField context={context} label={label} value={item.code} />
      ),
      { interactive: true },
    ),
    counterparty: field(
      HandshakeIcon,
      200,
      (item) => item.counterparty,
      (item) => <Legal1TextField value={item.counterparty} />,
    ),
    endsOn: field(
      CalendarXIcon,
      150,
      (item) => item.endsOn,
      (item, context, label) => (
        <Legal1DateField context={context} label={label} value={item.endsOn} />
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
    type: field(
      ListBulletsIcon,
      180,
      (item) => item.type,
      (item, { labels }) => (
        <Legal1TextField
          value={item.type ? labels.contractTypes[item.type] : null}
        />
      ),
    ),
  },
  getOwnerId: (item) => item.ownerId,
  getStageId: (item) => item.status,
  labels: (labels) => labels.contexts.contracts,
  settingsColumns: [
    'code',
    'type',
    'status',
    'endsOn',
    'amount',
    'clients',
    'counterparty',
    'owner',
  ],
  sorts: ['title', 'endsOn', 'amount'],
  stageColumn: 'status',
  stages: ({ labels }) =>
    legal1FixedStages(
      legal1ContractStatuses,
      labels.contractStatuses,
      legal1ContractStatusAppearance,
    ),
  views: ['all'],
}
