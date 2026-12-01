import { CalendarXIcon, HandshakeIcon, HashIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import {
  LegalAmountField,
  LegalDateField,
  LegalNumberField,
  LegalOwnerField,
  LegalPeopleField,
  LegalStageField,
  LegalTextField,
} from '../legal-fields'
import {
  legalContractStatusAppearance,
  legalContractStatuses,
} from '../legal-options'
import type {
  LegalContract,
  LegalContractColumnId,
  LegalContractSort,
  LegalContractView,
} from '../types'
import {
  type LegalDefinition,
  legalField,
  legalFixedStages,
} from './definition'

const field = legalField<LegalContract>

export const legalContractColumns: readonly LegalContractColumnId[] = [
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

export const legalContractDefinition: LegalDefinition<
  LegalContract,
  LegalContractColumnId,
  LegalContractView,
  LegalContractSort
> = {
  columns: legalContractColumns,
  context: 'contracts',
  defaultVisibleColumns: ['title', 'code', 'status', 'clients', 'owner'],
  fields: {
    amount: field(
      propertyIcons.amount,
      140,
      (item) => item.amountCents,
      (item, context) => (
        <LegalAmountField context={context} value={item.amountCents} />
      ),
    ),
    clients: field(
      propertyIcons.client,
      200,
      (item) => item.clients,
      (item, _, label) => (
        <LegalPeopleField label={label} names={item.clients} />
      ),
      { skeleton: 'avatar' },
    ),
    code: field(
      HashIcon,
      180,
      (item) => item.code,
      (item, context, label) => (
        <LegalNumberField context={context} label={label} value={item.code} />
      ),
      { interactive: true },
    ),
    counterparty: field(
      HandshakeIcon,
      200,
      (item) => item.counterparty,
      (item) => <LegalTextField value={item.counterparty} />,
    ),
    endsOn: field(
      CalendarXIcon,
      150,
      (item) => item.endsOn,
      (item, context, label) => (
        <LegalDateField context={context} label={label} value={item.endsOn} />
      ),
    ),
    owner: field(
      propertyIcons.person,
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
      propertyIcons.status,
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
    type: field(
      propertyIcons.type,
      180,
      (item) => item.type,
      (item, { labels }) => (
        <LegalTextField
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
    legalFixedStages(
      legalContractStatuses,
      labels.contractStatuses,
      legalContractStatusAppearance,
    ),
  views: ['all'],
}
