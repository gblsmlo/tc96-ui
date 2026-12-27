import type {
  RecordSingleContacts1Notes,
  RecordSingleContacts1Props,
} from '@tc96/blocks/records/record-single-contacts/record-single-contacts-1'
import { fn } from 'storybook/test'
import { richTextEditorPtBr } from '../../../../patterns/rich-text-editor/fixtures/rich-text-editor-texts.ts'
import {
  bruno,
  marina,
  options,
  overdueAttention,
} from '../../shared/record-single/record-single-data.ts'

export const personActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const personActivities: NonNullable<
  RecordSingleContacts1Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T13:05:00.000Z',
    body: 'Liguei para falar da parcela. Ela paga até sexta.',
    id: 'call',
    kind: 'comment',
  },
  {
    at: '2026-11-18T11:40:00.000Z',
    body: 'Oi, Marina. Atrasei a parcela deste mês. Posso pagar na sexta?',
    connector: 'email',
    id: 'installment',
    kind: 'connector',
    object: 'Parcela de novembro, de Helena Siqueira',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    actor: marina,
    at: '2026-11-17T18:30:00.000Z',
    body: 'Pedi a ela os extratos de setembro a novembro.',
    id: 'statement',
    kind: 'comment',
  },
  {
    actor: bruno,
    at: '2026-11-12T13:02:00.000Z',
    id: 'phone',
    kind: 'action',
    subject: 'Telefone',
    verb: 'alterou',
  },
  {
    actor: bruno,
    at: '2026-11-12T12:55:00.000Z',
    id: 'address',
    kind: 'action',
    subject: 'Endereço',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-10-30T12:20:00.000Z',
    body: 'Ela prefere receber as notícias do processo por e-mail.',
    id: 'reply',
    kind: 'comment',
  },
  {
    at: '2026-09-08T14:30:00.000Z',
    body: 'Olá, Helena. Segue a sua cópia do contrato assinado.',
    connector: 'email',
    id: 'welcome',
    kind: 'connector',
    object: 'Contrato assinado, para Helena Siqueira',
    state: 'answered',
    verb: 'enviou',
  },
  {
    actor: marina,
    at: '2026-09-08T14:10:00.000Z',
    id: 'contract',
    kind: 'action',
    subject: 'Honorários 2026/031',
    verb: 'assinou',
  },
  {
    actor: bruno,
    at: '2026-09-08T13:50:00.000Z',
    id: 'proxy',
    kind: 'action',
    object: 'Procuração.pdf',
    verb: 'anexou',
  },
  {
    actor: bruno,
    at: '2026-09-08T13:45:00.000Z',
    id: 'identity',
    kind: 'action',
    object: 'RG e CPF.pdf',
    verb: 'anexou',
  },
  {
    actor: marina,
    at: '2026-09-01T12:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o contato',
  },
]

const notes: RecordSingleContacts1Notes['defaultValue'] = [
  { children: [{ text: 'Quem é' }], type: 'h2' },
  {
    children: [
      { text: 'Professora aposentada, mora com a filha. Prefere falar ' },
      { bold: true, text: 'por WhatsApp, depois das 14h' },
      { text: '.' },
    ],
    type: 'p',
  },
  { children: [{ text: 'O que combinar na próxima conversa' }], type: 'h2' },
  {
    children: [
      {
        children: [
          { children: [{ text: 'Nova data da parcela vencida' }], type: 'lic' },
        ],
        type: 'li',
      },
      {
        children: [
          {
            children: [{ text: 'Extratos de setembro a novembro' }],
            type: 'lic',
          },
        ],
        type: 'li',
      },
    ],
    type: 'ul',
  },
]

export const person = {
  companyHref: (company) => `https://exemplo.com/${company}`,
  attention: [{ ...overdueAttention, meta: 'R$ 850,00' }],
  groups: {
    address: {
      city: 'São Paulo',
      number: '120',
      postalCode: '04700-000',
      state: 'SP',
      street: 'Rua Exemplo',
    },
    campaigns: [
      {
        badge: { label: 'Ganho', status: 'success' },
        id: 'card',
        text: '08/09/2026',
        title: 'Cobrança no cartão',
      },
      {
        badge: { label: 'Ganho', status: 'success' },
        id: 'pix',
        text: '14/10/2026',
        title: 'Golpe do Pix',
      },
      {
        badge: { label: 'Perdido', status: 'error' },
        id: 'interest',
        text: '03/11/2026',
        title: 'Juros abusivos',
      },
    ],
    documents: [
      { id: 'id', text: '08/09/2026', title: 'RG e CPF.pdf' },
      { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
    ],
    record: {
      createdAt: '2026-09-01T12:00:00.000Z',
      updatedAt: '2026-11-18T13:05:00.000Z',
    },
  },
  notes: {
    ...richTextEditorPtBr,
    'aria-label': 'Anotações',
    defaultValue: notes,
    onValueChange: fn(),
    placeholder: "Escreva sobre esta pessoa ou digite '/' para blocos",
  },
  properties: {
    company: 'colegio',
    email: 'helena@exemplo.com',
    phone: '+5511955550187',
    tags: ['Cliente'],
    taxId: '000.000.001-91',
  },
  propertyOptions: {
    company: [
      { label: 'Colégio Exemplo', value: 'colegio' },
      { label: 'Padaria Exemplo Ltda.', value: 'padaria' },
      { label: 'Clínica Exemplo', value: 'clinica' },
    ],
    tags: options(['Cliente', 'Consumidor']),
  },
  title: 'Helena Siqueira',
} satisfies RecordSingleContacts1Props
