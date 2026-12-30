import type { RecordSingleContacts2Props } from '@tc96/blocks/records/record-single'
import { fn } from 'storybook/test'
import { richTextEditorPtBr } from '../../../../patterns/rich-text-editor/fixtures/rich-text-editor-texts.ts'
import {
  bruno,
  marina,
  options,
  overdueAttention,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const companyActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const companyActivities: NonNullable<
  RecordSingleContacts2Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T12:50:00.000Z',
    body: 'O Caio quer resolver a rescisão com o fornecedor ainda este mês.',
    id: 'supplier',
    kind: 'comment',
  },
  {
    at: '2026-11-18T11:15:00.000Z',
    body: 'Bom dia! Segue o contrato com o fornecedor. Quais são os próximos passos?',
    connector: 'email',
    id: 'termination',
    kind: 'connector',
    object: 'Contrato com o fornecedor, de Caio Ferraz',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    actor: marina,
    at: '2026-11-13T17:45:00.000Z',
    body: 'A nova sócia passa a responder pelos contratos a partir de dezembro.',
    id: 'partner',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-12T14:00:00.000Z',
    id: 'lead',
    kind: 'action',
    object: 'Rescisão com fornecedor',
    verb: 'abriu o lead',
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
    at: '2026-11-11T13:10:00.000Z',
    id: 'email',
    kind: 'action',
    subject: 'E-mail',
    verb: 'alterou',
  },
  {
    at: '2026-10-05T12:00:00.000Z',
    body: 'Olá, Caio. Segue o relatório do consultivo de setembro.',
    connector: 'email',
    id: 'report',
    kind: 'connector',
    object: 'Relatório de setembro, para Caio Ferraz',
    state: 'answered',
    verb: 'enviou',
  },
  {
    actor: bruno,
    at: '2026-09-08T14:10:00.000Z',
    id: 'contract',
    kind: 'action',
    subject: 'Consultivo mensal 2026/018',
    verb: 'cadastrou',
  },
  {
    actor: bruno,
    at: '2026-09-08T13:40:00.000Z',
    id: 'bylaws',
    kind: 'action',
    object: 'Contrato social.pdf',
    verb: 'anexou',
  },
  {
    actor: marina,
    at: '2026-09-01T12:10:00.000Z',
    id: 'caio',
    kind: 'action',
    subject: 'Caio Ferraz',
    verb: 'vinculou',
  },
  {
    actor: marina,
    at: '2026-09-01T12:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o contato',
  },
]

const notes: NonNullable<RecordSingleContacts2Props['notes']>['defaultValue'] =
  [
    {
      children: [
        { text: 'Padaria de bairro com duas lojas. Os contratos passam ' },
        { bold: true, text: 'pelos dois sócios' },
        { text: '.' },
      ],
      type: 'p',
    },
  ]

export const company = {
  attention: [{ ...overdueAttention, meta: 'R$ 850,00' }],
  groups: {
    address: {
      city: 'São Paulo',
      number: '900',
      postalCode: '04500-000',
      state: 'SP',
      street: 'Avenida Exemplo',
    },
    documents: [
      { id: 'bylaws', text: '08/09/2026', title: 'Contrato social.pdf' },
      { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
    ],
    leads: [
      {
        badge: { label: 'Em aberto', status: 'run' },
        id: 'supplier',
        text: '12/11/2026',
        title: 'Rescisão com fornecedor',
      },
    ],
    record: {
      createdAt: '2026-09-01T12:00:00.000Z',
      updatedAt: '2026-11-18T12:50:00.000Z',
    },
    associations: [
      {
        badge: { label: 'Principal' },
        icon: 'person',
        id: 'caio',
        section: 'contacts',
        text: 'Sócio',
        title: 'Caio Ferraz',
      },
      {
        icon: 'person',
        id: 'livia',
        section: 'contacts',
        text: 'Sócia',
        title: 'Lívia Andrade',
      },
    ],
  },
  notes: {
    ...richTextEditorPtBr,
    'aria-label': 'Anotações',
    defaultValue: notes,
    onValueChange: fn(),
    placeholder: "Escreva sobre esta empresa ou digite '/' para blocos",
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
