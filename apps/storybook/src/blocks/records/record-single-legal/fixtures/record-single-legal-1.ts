import type {
  RecordSingleLegal1Props,
  RecordSingleLegal1Publication,
} from '@tc96/blocks/records/record-single-legal/record-single-legal-1'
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

const court = {
  icon: 'case',
  id: 'tjsp',
  kind: 'system',
  label: 'TJSP',
} as const

const parties =
  'Processo 9990002-37.2026.8.26.9999. Procedimento comum cível. Autora: Helena Siqueira. Réu: Banco Exemplo S.A.'

export const publications: readonly RecordSingleLegal1Publication[] = [
  {
    division: '3ª Vara Cível, TJSP',
    id: 'evidence',
    publishedAt: '2026-11-17',
    status: { label: 'Sem decisão', tone: 'warning' },
    text: [
      parties,
      'Vistos. Especifiquem as partes, no prazo de 5 dias, as provas que pretendem produzir, dizendo o que cada uma vai demonstrar. Sem manifestação, o processo será julgado no estado em que se encontra. Intimem-se.',
      'Advogados: Marina Costa e Rui Tavares.',
    ],
    title: 'Especificação de provas',
  },
  {
    division: '3ª Vara Cível, TJSP',
    id: 'reply',
    publishedAt: '2026-10-29',
    status: { label: 'Virou prazo', text: 'Réplica · 24/11' },
    text: [
      parties,
      'Manifeste-se a parte autora, no prazo de 15 dias, sobre a contestação e os documentos juntados. Intime-se.',
      'Advogada: Marina Costa.',
    ],
    title: 'Intimação para réplica',
  },
]

const activities: RecordSingleLegal1Props['activities'] = [
  {
    actor: bruno,
    at: '2026-11-17T18:20:00.000Z',
    body: 'Avisei a cliente sobre a réplica. Ela manda o extrato até quinta.',
    id: 'notice',
    kind: 'comment',
  },
  {
    at: '2026-11-17T11:00:00.000Z',
    connector: 'publications',
    id: 'evidence',
    kind: 'connector',
    object: 'Especificação de provas',
    state: 'undecided',
    verb: 'publicou',
  },
  {
    actor: court,
    at: '2026-11-16T17:00:00.000Z',
    id: 'conclusion',
    kind: 'action',
    subject: 'Autos conclusos para despacho',
    verb: 'registrou',
  },
  {
    actor: marina,
    at: '2026-10-30T12:12:00.000Z',
    id: 'phase',
    kind: 'action',
    object: 'Réplica',
    preposition: 'para',
    subject: 'Fase',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-10-30T12:05:00.000Z',
    id: 'deadline',
    kind: 'action',
    subject: 'Prazo da réplica',
    verb: 'criou',
  },
  {
    at: '2026-10-29T11:00:00.000Z',
    connector: 'publications',
    id: 'reply',
    kind: 'connector',
    object: 'Intimação para réplica',
    state: 'decided',
    verb: 'publicou',
  },
  {
    actor: court,
    at: '2026-10-26T17:00:00.000Z',
    id: 'defense',
    kind: 'action',
    subject: 'Contestação juntada',
    verb: 'registrou',
  },
  {
    actor: court,
    at: '2026-10-05T17:00:00.000Z',
    id: 'service',
    kind: 'action',
    subject: 'Citação cumprida',
    verb: 'registrou',
  },
  {
    actor: court,
    at: '2026-09-10T17:00:00.000Z',
    id: 'filing',
    kind: 'action',
    subject: 'Processo distribuído',
    verb: 'registrou',
  },
]

export const lawsuit = {
  activities,
  activitySeenAt: '2026-11-16T20:00:00.000Z',
  alerts: {
    activity: { label: '1 sem decisão', tone: 'warning' },
    money: overdueAlert,
  },
  attention: [
    {
      actions: [
        { icon: 'deadline', id: 'open', label: 'Ver prazo' },
        { icon: 'answered', id: 'complete', label: 'Marcar como cumprido' },
        { icon: 'status', id: 'task', label: 'Criar tarefa' },
      ],
      icon: 'deadline',
      id: 'agenda',
      meta: 'Fatal 24/11',
      title: 'Réplica vence em 3 dias úteis',
      tone: 'warning',
    },
    {
      actions: [
        { icon: 'publication', id: 'open', label: 'Ler publicação' },
        { icon: 'deadline', id: 'deadline', label: 'Criar prazo' },
        { icon: 'schedule', id: 'hearing', label: 'Marcar audiência' },
        { icon: 'status', id: 'task', label: 'Criar tarefa' },
      ],
      icon: 'publication',
      id: 'activity',
      meta: 'Especificação de provas',
      title: '1 publicação sem decisão',
      tone: 'warning',
    },
    { ...overdueAttention, meta: 'R$ 850,00' },
  ],
  description:
    'Cliente contesta 11 cobranças de um seguro que não contratou. O banco juntou um contrato com assinatura que ela não reconhece. Pedido: devolução em dobro e dano moral.',
  groupOptions: {},
  groups: {
    accountability: [],
    agenda: [
      {
        badge: { label: '3 dias úteis', tone: 'warning' },
        icon: 'deadline',
        id: 'reply',
        section: 'upcoming',
        text: '24/11',
        title: 'Réplica',
      },
      {
        checked: false,
        id: 'statement',
        section: 'upcoming',
        text: '19/11',
        title: 'Pedir extrato atualizado à cliente',
      },
      {
        icon: 'schedule',
        id: 'hearing',
        section: 'upcoming',
        text: '09/12, 14:00',
        title: 'Audiência de conciliação',
      },
      {
        checked: true,
        id: 'notice',
        section: 'done',
        text: '17/11',
        title: 'Avisar a cliente sobre a réplica',
      },
      {
        checked: true,
        id: 'officer',
        section: 'done',
        text: '02/10',
        title: 'Pagar a diligência do oficial',
      },
      {
        checked: true,
        id: 'costs',
        section: 'done',
        text: '10/09',
        title: 'Pagar as custas iniciais',
      },
    ],
    documents: [
      {
        id: 'defense',
        text: '26/10/2026',
        title: 'Contestação do banco.pdf',
      },
      { id: 'petition', text: '10/09/2026', title: 'Petição inicial.pdf' },
      {
        id: 'receipt',
        text: '10/09/2026',
        title: 'Comprovante das custas.pdf',
      },
      { id: 'card', text: '08/09/2026', title: 'Contrato do cartão.pdf' },
      { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
    ],
    expenses: [
      { id: 'costs', text: 'R$ 426,00', title: 'Custas iniciais' },
      { id: 'officer', text: 'R$ 105,00', title: 'Diligência do oficial' },
    ],
    fees,
    installments,
    lawsuit: {
      actionClass: 'Procedimento comum cível',
      claimAmount: 2840000,
      court: 'TJSP',
      division: '3ª Vara Cível',
      instance: 'first',
      justice: 'state',
      number: '9990002-37.2026.8.26.9999',
      subject: 'Dano moral',
      venue: 'Santo Amaro',
    },
    money: { ...money, expenses: 53100, refundable: 10500 },
    parties: [
      {
        badge: { label: 'Cliente', tone: 'info' },
        id: 'helena',
        text: 'Autora',
        title: 'Helena Siqueira',
      },
      {
        icon: 'company',
        id: 'bank',
        text: 'Réu',
        title: 'Banco Exemplo S.A.',
      },
      {
        icon: 'lawyer',
        id: 'rui',
        text: 'Advogado do réu',
        title: 'Rui Tavares',
      },
      {
        icon: 'appeal',
        id: 'appeal',
        text: '2º grau',
        title: 'Agravo de instrumento',
      },
    ],
    record: {
      createdAt: '2026-09-10T17:00:00.000Z',
      updatedAt: '2026-11-17T18:20:00.000Z',
    },
    refund: { refundable: 10500, refunded: 42600, total: 53100 },
  },
  properties: {
    contract: 'Honorários 2026/031',
    defendant: 'Banco Exemplo S.A.',
    owner: 'marina',
    phase: 'Réplica',
    plaintiff: 'Helena Siqueira',
    tags: ['Consumidor', 'Banco'],
  },
  propertyOptions: {
    contract: options(['Honorários 2026/031']),
    owner: owners,
    phase: options(['Conhecimento', 'Réplica', 'Instrução', 'Sentença']),
    tags: options(['Consumidor', 'Banco', 'Pix']),
  },
  title: 'Indenização por cobrança indevida em cartão',
} satisfies RecordSingleLegal1Props
