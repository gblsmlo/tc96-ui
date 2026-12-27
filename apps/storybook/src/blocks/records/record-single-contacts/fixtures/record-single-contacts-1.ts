import type { RecordSingleContacts1Props } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-1'
import {
  bruno,
  fees,
  installments,
  marina,
  money,
  options,
  overdueAlert,
  overdueAttention,
} from '../../shared/record-single/record-single-data.ts'

export const person = {
  activities: [
    {
      actor: bruno,
      at: '2026-11-12T13:02:00.000Z',
      id: 'phone',
      kind: 'action',
      subject: 'Telefone',
      verb: 'alterou',
    },
    {
      actor: marina,
      at: '2026-09-08T14:10:00.000Z',
      id: 'contract',
      kind: 'action',
      subject: 'Honorários 2026/031',
      verb: 'assinou',
    },
  ],
  activitySeenAt: '2026-11-12T20:00:00.000Z',
  alerts: { money: overdueAlert },
  attention: [{ ...overdueAttention, meta: 'R$ 850,00' }],
  groups: {
    address: {
      city: 'São Paulo',
      number: '120',
      postalCode: '04700-000',
      state: 'SP',
      street: 'Rua Exemplo',
    },
    companies: [],
    contracts: [
      {
        badge: { label: 'Ativo', status: 'success' },
        id: 'fees',
        text: '08/09/2026',
        title: 'Honorários 2026/031',
      },
    ],
    documents: [
      { id: 'id', text: '08/09/2026', title: 'RG e CPF.pdf' },
      { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
    ],
    fees,
    installments,
    leads: [
      {
        badge: { label: 'Ganho', status: 'success' },
        id: 'card',
        text: '08/09/2026',
        title: 'Cobrança no cartão',
      },
    ],
    money,
    record: {
      createdAt: '2026-09-01T12:00:00.000Z',
      updatedAt: '2026-11-12T13:02:00.000Z',
    },
  },
  properties: {
    email: 'helena@exemplo.com',
    phone: '+5511955550187',
    tags: ['Cliente'],
    taxId: '000.000.001-91',
  },
  propertyOptions: { tags: options(['Cliente', 'Consumidor']) },
  title: 'Helena Siqueira',
} satisfies RecordSingleContacts1Props
