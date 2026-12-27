import type { RecordSingleContacts2Props } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-2'
import {
  bruno,
  fees,
  installments,
  marina,
  money,
  options,
  overdueAlert,
  overdueAttention,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const company = {
  activities: [
    {
      actor: marina,
      at: '2026-11-13T17:45:00.000Z',
      body: 'A nova sócia passa a responder pelos contratos a partir de dezembro.',
      id: 'partner',
      kind: 'comment',
    },
    {
      actor: bruno,
      at: '2026-11-11T13:20:00.000Z',
      id: 'person',
      kind: 'action',
      subject: 'Lívia Andrade',
      verb: 'vinculou',
    },
    {
      actor: bruno,
      at: '2026-09-08T14:10:00.000Z',
      id: 'contract',
      kind: 'action',
      subject: 'Consultivo mensal 2026/018',
      verb: 'cadastrou',
    },
  ],
  activitySeenAt: '2026-11-13T18:00:00.000Z',
  alerts: { money: overdueAlert },
  attention: [{ ...overdueAttention, meta: 'R$ 850,00' }],
  groups: {
    address: {
      city: 'São Paulo',
      number: '900',
      postalCode: '04500-000',
      state: 'SP',
      street: 'Avenida Exemplo',
    },
    contracts: [
      {
        badge: { label: 'Ativo', tone: 'success' },
        id: 'advisory',
        text: '08/09/2026',
        title: 'Consultivo mensal 2026/018',
      },
    ],
    documents: [
      { id: 'bylaws', text: '08/09/2026', title: 'Contrato social.pdf' },
      { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
    ],
    fees,
    installments,
    leads: [
      {
        badge: { label: 'Em aberto', tone: 'info' },
        id: 'supplier',
        text: '12/11/2026',
        title: 'Rescisão com fornecedor',
      },
    ],
    money,
    people: [
      {
        badge: { label: 'Principal', tone: 'info' },
        id: 'caio',
        text: 'Sócio',
        title: 'Caio Ferraz',
      },
      { id: 'livia', text: 'Sócia', title: 'Lívia Andrade' },
    ],
    record: {
      createdAt: '2026-09-01T12:00:00.000Z',
      updatedAt: '2026-11-13T17:45:00.000Z',
    },
  },
  properties: {
    email: 'contato@padariaexemplo.com',
    owner: 'marina',
    phone: '+551155550170',
    tags: ['Cliente'],
    taxId: '00.000.000/0001-91',
  },
  propertyOptions: { owner: owners, tags: options(['Cliente', 'Consultivo']) },
  title: 'Padaria Exemplo Ltda.',
} satisfies RecordSingleContacts2Props
