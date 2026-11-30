import {
  CircleHalfTiltIcon,
  CurrencyCircleDollarIcon,
  ReceiptIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  Legal1AmountField,
  Legal1OwnerField,
  Legal1PeopleField,
  Legal1StageField,
  Legal1TextField,
} from '../legal-1-fields'
import {
  legal1FeeStatusAppearance,
  legal1FeeStatuses,
} from '../legal-1-options'
import type {
  Legal1Fee,
  Legal1FeeColumnId,
  Legal1FeeSort,
  Legal1FeeView,
} from '../types'
import {
  type Legal1Definition,
  legal1Field,
  legal1FixedStages,
} from './definition'

const field = legal1Field<Legal1Fee>

export const legal1FeeColumns: readonly Legal1FeeColumnId[] = [
  'title',
  'status',
  'clients',
  'owner',
  'billingModel',
  'amount',
]

export const legal1FeeDefinition: Legal1Definition<
  Legal1Fee,
  Legal1FeeColumnId,
  Legal1FeeView,
  Legal1FeeSort
> = {
  columns: legal1FeeColumns,
  context: 'fees',
  defaultVisibleColumns: ['title', 'status', 'clients', 'owner'],
  fields: {
    amount: field(
      CurrencyCircleDollarIcon,
      140,
      (item) => item.amountCents,
      (item, context) => (
        <Legal1AmountField context={context} value={item.amountCents} />
      ),
    ),
    billingModel: field(
      ReceiptIcon,
      160,
      (item) => item.billingModel,
      (item, { labels }) => (
        <Legal1TextField
          value={
            item.billingModel ? labels.billingModels[item.billingModel] : null
          }
        />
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
      150,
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
  labels: (labels) => labels.contexts.fees,
  settingsColumns: ['status', 'billingModel', 'amount', 'clients', 'owner'],
  sorts: ['updated', 'title', 'amount'],
  stageColumn: 'status',
  stages: ({ labels }) =>
    legal1FixedStages(
      legal1FeeStatuses,
      labels.feeStatuses,
      legal1FeeStatusAppearance,
    ),
  views: ['all'],
}
