import type { RecordSingleLegal2Props } from '@tc96/blocks/records/record-single'
import {
  fees,
  lead,
} from '../../record-single-contract/fixtures/record-single-contract-1.ts'
import {
  caseItem,
  contractLink,
  copyLink,
  recordInfo,
} from '../../record-single-finance/fixtures/finance-record-data.ts'
import {
  bruno,
  marina,
  options,
  owners,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'

export const caseActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const caseActivities: NonNullable<
  RecordSingleLegal2Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T13:20:00.000Z',
    body: 'O Procon marcou a audiência de conciliação para 2 de dezembro.',
    id: 'hearing',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-16T17:30:00.000Z',
    id: 'phase',
    kind: 'action',
    object: 'Negociação',
    preposition: 'para',
    subject: 'Fase',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-08-03T12:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o caso',
  },
]

export const legalCase = {
  attention: [
    {
      actions: [
        { icon: 'schedule', id: 'open', label: 'Ver compromisso' },
        { icon: 'task', id: 'task', label: 'Criar tarefa' },
      ],
      icon: 'schedule',
      id: 'hearing',
      meta: '02/12, 10:00',
      title: 'Audiência de conciliação no Procon',
      tone: 'warning',
    },
  ],
  description:
    'Helena quer cancelar o seguro e receber de volta o que pagou. A negociação com o banco corre no Procon enquanto o processo trata do dano moral.',
  groupOptions: recordGroupOptions,
  groups: {
    associations: [
      lead,
      { ...caseItem, icon: 'case', section: 'cases' },
      { ...contractLink, icon: 'contract', section: 'contracts' },
    ],
    documents: [
      { id: 'claim', text: '16/11/2026', title: 'Reclamação no Procon.pdf' },
      { id: 'proxy', text: '03/08/2026', title: 'Procuração.pdf' },
    ],
    fees,
    record: recordInfo,
  },
  moreActions: [
    copyLink,
    { icon: 'archive', id: 'archive', label: 'Arquivar caso' },
  ],
  properties: {
    area: 'Consumidor',
    client: 'Helena Siqueira',
    otherParty: 'Banco Exemplo S.A.',
    owner: 'marina',
    phase: 'Negociação',
    tags: ['Consumidor', 'Banco'],
  },
  propertyOptions: {
    area: options(['Consumidor', 'Bancário', 'Trabalhista']),
    owner: owners,
    phase: options(['Análise', 'Negociação', 'Acordo', 'Encerrado']),
    tags: options(['Consumidor', 'Banco', 'Pix']),
  },
  title: 'Cancelamento do seguro no cartão',
} satisfies RecordSingleLegal2Props
