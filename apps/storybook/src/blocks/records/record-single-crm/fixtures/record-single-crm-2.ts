import type { RecordSingleCrm2Props } from '@tc96/blocks/records/record-single-crm/record-single-crm-2'
import { companyNotes } from './crm-notes.ts'
import {
  bruno,
  marina,
  owners,
} from '../../shared/record-single/record-single-data.ts'
import {
  mainContactItem,
  moreActions,
  nextMeeting,
  nextTask,
  openOpportunities,
  recordInfo,
} from './crm-record-data.ts'

export const crm2Activities: NonNullable<RecordSingleCrm2Props['activities']> =
  [
    {
      at: '2026-11-18T12:30:00.000Z',
      body: 'Bom dia! A diretoria pediu a proposta com o prazo de implantação.',
      connector: 'email',
      id: 'reply',
      kind: 'connector',
      object: 'Proposta do plano anual, de Marta Vilela',
      state: 'unanswered',
      verb: 'recebeu',
    },
    {
      actor: bruno,
      at: '2026-11-17T18:20:00.000Z',
      body: 'Marta decide junto com o financeiro. O prazo pesa mais que o preço.',
      id: 'note',
      kind: 'comment',
    },
    {
      actor: marina,
      at: '2026-11-16T14:00:00.000Z',
      id: 'opportunity',
      kind: 'action',
      object: 'Treinamento da equipe',
      verb: 'abriu a oportunidade',
    },
    {
      at: '2026-11-13T15:00:00.000Z',
      body: 'Olá, Marta. Segue a proposta do plano anual.',
      connector: 'email',
      id: 'proposal',
      kind: 'connector',
      object: 'Proposta do plano anual, para Marta Vilela',
      state: 'answered',
      verb: 'enviou',
    },
    {
      actor: marina,
      at: '2026-10-05T12:00:00.000Z',
      id: 'created',
      kind: 'action',
      verb: 'criou o registro',
    },
  ]

export const crm2Record = {
  attention: [nextTask, nextMeeting],
  notes: companyNotes,
  groups: {
    address: {
      city: 'São Paulo',
      number: '1200',
      postalCode: '04500-000',
      state: 'SP',
      street: 'Avenida Exemplo',
    },
    documents: [
      { id: 'proposal', text: '13/11/2026', title: 'Proposta comercial.pdf' },
    ],
    opportunities: [
      ...openOpportunities,
      {
        badge: { label: 'Ganho', status: 'success' },
        href: '/oportunidades/diagnostico',
        id: 'diagnostico',
        text: 'R$ 32.000',
        title: 'Diagnóstico inicial',
      },
    ],
    people: [
      { ...mainContactItem, text: 'Diretora de operações' },
      {
        href: '/pessoas/rui-prado',
        id: 'rui-prado',
        person: { name: 'Rui Prado' },
        text: 'Gerente financeiro',
        title: 'Rui Prado',
      },
    ],
    record: recordInfo,
  },
  moreActions,
  properties: {
    annualRevenue: 1250000000,
    linkedin: 'linkedin.com/company/exemplo',
    owner: 'bruno',
    website: 'exemplo.com.br',
  },
  propertyOptions: { owner: owners },
  subtitle: 'Indústria de alimentos · São Paulo, SP',
  title: 'Exemplo Alimentos',
} satisfies RecordSingleCrm2Props
