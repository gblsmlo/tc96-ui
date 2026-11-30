import {
  CircleHalfTiltIcon,
  CurrencyCircleDollarIcon,
  ReceiptIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  LegalAmountField,
  LegalOwnerField,
  LegalPeopleField,
  LegalStageField,
  LegalTextField,
} from '../legal-fields'
import { legalFeeStatusAppearance, legalFeeStatuses } from '../legal-options'
import type {
  LegalFee,
  LegalFeeColumnId,
  LegalFeeSort,
  LegalFeeView,
} from '../types'
import {
  type LegalDefinition,
  legalField,
  legalFixedStages,
} from './definition'

const field = legalField<LegalFee>

export const legalFeeColumns: readonly LegalFeeColumnId[] = [
  'title',
  'status',
  'clients',
  'owner',
  'billingModel',
  'amount',
]

export const legalFeeDefinition: LegalDefinition<
  LegalFee,
  LegalFeeColumnId,
  LegalFeeView,
  LegalFeeSort
> = {
  columns: legalFeeColumns,
  context: 'fees',
  defaultVisibleColumns: ['title', 'status', 'clients', 'owner'],
  fields: {
    amount: field(
      CurrencyCircleDollarIcon,
      140,
      (item) => item.amountCents,
      (item, context) => (
        <LegalAmountField context={context} value={item.amountCents} />
      ),
    ),
    billingModel: field(
      ReceiptIcon,
      160,
      (item) => item.billingModel,
      (item, { labels }) => (
        <LegalTextField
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
        <LegalPeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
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
      150,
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
  labels: (labels) => labels.contexts.fees,
  settingsColumns: ['status', 'billingModel', 'amount', 'clients', 'owner'],
  sorts: ['updated', 'title', 'amount'],
  stageColumn: 'status',
  stages: ({ labels }) =>
    legalFixedStages(
      legalFeeStatuses,
      labels.feeStatuses,
      legalFeeStatusAppearance,
    ),
  views: ['all'],
}
