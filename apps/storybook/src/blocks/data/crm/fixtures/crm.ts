import type { CrmContactsOption } from '@tc96/blocks/data/crm/crm-1'
import type {
  CrmLead,
  CrmLeadsOption,
  CrmLeadsPerson,
  CrmLeadsStage,
} from '@tc96/blocks/data/crm/crm-2'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import { crm4Record } from '../../../records/record-single-crm/fixtures/record-single-crm-4.ts'
import type { StoredCollectionView } from '../../shared/collection-storage.ts'

export const tags: CrmContactsOption[] = [
  { id: 'indicacao', label: 'Indicação' },
  { id: 'vip', label: 'VIP' },
  { id: 'inadimplente', label: 'Inadimplente' },
]

/** Fills a masked document with made-up digits, so a copy takes a whole number. */
export const documentOf = (masked: string | null, id: string) =>
  masked?.replace(/•/g, (_, index: number) =>
    String((id.charCodeAt(id.length - 1) * 7 + index * index * 3 + index) % 10),
  ) ?? null

export const savedViews: readonly StoredCollectionView[] = [
  {
    id: 'view-1',
    label: 'Clientes VIP',
    settings: { filters: { tags: ['vip'] } },
  },
  {
    id: 'view-2',
    label: 'Arquivados recentes',
    settings: {
      filters: { archived: 'only' },
      sort: { direction: 'desc', id: 'created' },
    },
  },
]

export const stages: CrmLeadsStage[] = [
  { id: 'novo', label: 'Novo contato', category: 'backlog' },
  { id: 'qualificacao', label: 'Qualificação', category: 'todo' },
  { id: 'reuniao', label: 'Reunião agendada', category: 'in-progress' },
  { id: 'proposta', label: 'Proposta enviada', category: 'in-review' },
  { id: 'negociacao', label: 'Negociação', category: 'in-review' },
  { id: 'contrato', label: 'Contrato', category: 'done' },
  { id: 'triagem', inactive: true, label: 'Triagem', category: 'backlog' },
]

export const owners: CrmLeadsPerson[] = [
  { id: 'marina', label: 'Marina Costa' },
  { id: 'joao', label: 'João Pereira' },
  { id: 'lucas', label: 'Lucas Almeida' },
  { id: 'ana', label: 'Ana Ribeiro' },
  { id: 'bruno', label: 'Bruno Lima' },
].map((owner) => ({ ...owner, imageUrl: avatarUrl(owner.label) }))

export const leadTags: CrmLeadsOption[] = [
  { id: 'quente', label: 'Quente' },
  { id: 'recorrente', label: 'Recorrente' },
  { id: 'grande-conta', label: 'Grande conta' },
  { id: 'parceiro', label: 'Parceiro' },
]

export const leadSavedViews: readonly StoredCollectionView[] = [
  {
    id: 'sv-quentes',
    label: 'Meus leads quentes',
    settings: { filters: { tags: ['quente'] } },
  },
  {
    id: 'sv-propostas',
    label: 'Propostas em aberto',
    settings: {
      filters: { stage: 'proposta' },
      groupBy: null,
      layout: 'list',
      sort: { direction: 'desc', id: 'value' },
    },
  },
]

export const leads: CrmLead[] = [
  {
    archived: false,
    closeDate: crm4Record.properties.closeDate,
    company: crm4Record.groups.company[0].title,
    contact: crm4Record.groups.contact[0].title,
    id: 'plano-anual',
    nextAction: crm4Record.attention[0].title,
    nextActionAt: '2026-11-18',
    origin: 'referral',
    ownerId: crm4Record.properties.owner,
    relatedCounts: { comment: 1, document: 1, task: 1 },
    stageId: 'proposta',
    status: 'open',
    summary:
      'Plano anual com implantação em duas unidades. A diretoria decide até o fim de novembro.',
    tagIds: ['quente'],
    title: crm4Record.title,
    valueCents: crm4Record.properties.amount,
  },
  {
    archived: false,
    closeDate: '2026-12-18',
    company: 'Padaria Pão Dourado',
    contact: 'Carla Mendes',
    id: 'lead-201',
    nextAction: 'Ligar para entender o volume de notas',
    nextActionAt: '2026-11-27',
    origin: 'referral',
    ownerId: 'marina',
    relatedCounts: { comment: 1, document: 0, task: 1 },
    stageId: 'qualificacao',
    status: 'open',
    summary:
      'Padaria com três lojas que emite notas à mão. Quer um ERP para juntar vendas, estoque e financeiro.',
    tagIds: ['quente'],
    title: 'Implantação de ERP na Padaria Pão Dourado',
    valueCents: 1_850_000,
  },
  {
    archived: false,
    closeDate: '2026-12-05',
    company: 'Clínica Sorriso Leve',
    contact: 'Renato Faria',
    id: 'lead-202',
    nextAction: 'Enviar a proposta revisada',
    nextActionAt: '2026-11-20',
    nextActionOverdue: true,
    origin: 'website',
    ownerId: 'joao',
    relatedCounts: { comment: 2, document: 1, task: 2 },
    stageId: 'proposta',
    status: 'open',
    summary:
      'Clínica com seis dentistas. Pediu o plano anual com desconto e suporte no horário comercial.',
    tagIds: ['recorrente'],
    title: 'Plano anual para a Clínica Sorriso Leve',
    valueCents: 960_000,
  },
  {
    archived: false,
    closeDate: '2026-12-11',
    company: 'TransVale Logística S.A.',
    contact: 'Gustavo Rezende',
    id: 'lead-203',
    nextAction: 'Reunião com o financeiro',
    nextActionAt: '2026-12-02',
    origin: 'existing-client',
    ownerId: 'lucas',
    relatedCounts: { comment: 3, document: 2, task: 3 },
    stageId: 'negociacao',
    status: 'open',
    summary:
      'Cliente há dois anos. Quer passar de 40 para 120 licenças e incluir a filial de Santos.',
    tagIds: ['grande-conta', 'recorrente'],
    title: 'Expansão de licenças da TransVale',
    valueCents: 4_200_000,
  },
  {
    archived: false,
    closeDate: null,
    company: 'Café Serra Azul',
    contact: 'Beatriz Lima',
    id: 'lead-204',
    nextAction: null,
    nextActionAt: null,
    origin: 'social-media',
    ownerId: 'marina',
    relatedCounts: { comment: 4, document: 0, task: 0 },
    stageId: 'novo',
    status: 'open',
    summary:
      'Cafeteria nova que quer atrair clientes do bairro. Ainda não definiu quanto pode investir.',
    tagIds: [],
    title: 'Consultoria de marketing para o Café Serra Azul',
    valueCents: null,
  },
  {
    archived: false,
    closeDate: '2026-12-15',
    company: 'Construtora Horizonte',
    contact: null,
    id: 'lead-205',
    nextAction: 'Confirmar a pauta da reunião',
    nextActionAt: '2026-11-26',
    origin: 'event',
    ownerId: 'ana',
    relatedCounts: { comment: 0, document: 1, task: 1 },
    stageId: 'reuniao',
    status: 'open',
    summary:
      'Equipe de 25 pessoas que começou a usar o sistema. Quer dois dias de treinamento no escritório.',
    tagIds: ['quente'],
    title: 'Treinamento da equipe da Construtora Horizonte',
    valueCents: 1_200_000,
  },
  {
    archived: false,
    closeDate: '2026-11-16',
    closeDateOverdue: true,
    company: 'Ótica Visão Clara',
    contact: 'Paulo Henrique',
    id: 'lead-206',
    nextAction: 'Pedir a planilha de clientes atual',
    nextActionAt: '2026-11-18',
    nextActionOverdue: true,
    origin: 'paid-ads',
    ownerId: 'joao',
    relatedCounts: { comment: 1, document: 2, task: 2 },
    stageId: 'qualificacao',
    status: 'open',
    summary:
      'Ótica que guarda os clientes em planilhas. Precisa migrar os dados sem parar as vendas.',
    tagIds: [],
    title: 'Migração de dados da Ótica Visão Clara',
    valueCents: 380_000,
  },
  {
    archived: false,
    closeDate: '2026-12-22',
    company: 'Loja Bela Casa',
    contact: 'Sandra Melo',
    editable: false,
    id: 'lead-207',
    nextAction: 'Aguardar o retorno do sócio',
    nextActionAt: '2026-11-29',
    origin: 'referral',
    ownerId: 'lucas',
    relatedCounts: { comment: 2, document: 0, task: 3 },
    stageId: 'proposta',
    status: 'open',
    summary:
      'Loja de decoração que vende em dois marketplaces. Quer o estoque atualizado em um só lugar.',
    tagIds: ['parceiro'],
    title: 'Integração com marketplace da Loja Bela Casa',
    valueCents: 2_750_000,
  },
  {
    archived: false,
    closeDate: '2026-11-30',
    company: 'Escola Pequeno Saber',
    contact: 'Fernanda Rocha',
    id: 'lead-208',
    nextAction: 'Enviar o contrato para assinatura',
    nextActionAt: '2026-11-28',
    origin: 'website',
    ownerId: 'ana',
    relatedCounts: { comment: 3, document: 1, task: 0 },
    stageId: 'contrato',
    status: 'open',
    summary:
      'Escola que já usa o produto. Quer um contato fixo para o período de matrículas.',
    tagIds: ['recorrente'],
    title: 'Suporte dedicado para a Escola Pequeno Saber',
    valueCents: 640_000,
  },
  {
    archived: false,
    closeDate: '2027-01-20',
    company: 'Rede Farmavida',
    contact: 'Tiago Fonseca',
    id: 'lead-209',
    nextAction: 'Apresentar o piloto à diretoria',
    nextActionAt: '2026-12-04',
    origin: 'event',
    ownerId: 'marina',
    relatedCounts: { comment: 4, document: 2, task: 1 },
    stageId: 'negociacao',
    status: 'open',
    summary:
      'Rede com 60 farmácias. Quer testar os painéis em cinco lojas antes de levar às outras.',
    tagIds: ['grande-conta', 'quente'],
    title: 'Piloto de BI para a Rede Farmavida',
    valueCents: 5_100_000,
  },
  {
    archived: false,
    closeDate: null,
    company: 'Academia Movimento',
    contact: null,
    id: 'lead-210',
    nextAction: null,
    nextActionAt: null,
    origin: 'existing-client',
    ownerId: null,
    relatedCounts: { comment: 0, document: 0, task: 2 },
    stageId: 'novo',
    status: 'open',
    summary:
      'Contrato termina no próximo mês. A academia quer manter o plano e rever o preço.',
    tagIds: ['recorrente'],
    title: 'Renovação da Academia Movimento',
    valueCents: 720_000,
  },
  {
    archived: true,
    closeDate: null,
    company: 'Hotel Mar Azul',
    contact: null,
    id: 'lead-211',
    nextAction: null,
    nextActionAt: null,
    origin: 'other',
    ownerId: 'joao',
    relatedCounts: { comment: 1, document: 1, task: 3 },
    stageId: 'qualificacao',
    status: 'lost',
    summary:
      'Pediu um site com reservas e fechou com outro fornecedor pelo prazo.',
    tagIds: [],
    title: 'Site institucional do Hotel Mar Azul',
    valueCents: 290_000,
  },
  {
    archived: false,
    closeDate: null,
    company: 'Distribuidora Norte',
    contact: 'Ricardo Alves',
    id: 'lead-212',
    nextAction: null,
    nextActionAt: null,
    origin: 'referral',
    ownerId: 'lucas',
    relatedCounts: { comment: 2, document: 2, task: 0 },
    stageId: 'triagem',
    status: 'lost',
    summary:
      'Distribuidora que cobra os clientes por telefone. Adiou o projeto por falta de verba.',
    tagIds: [],
    title: 'Automação de cobranças da Distribuidora Norte',
    valueCents: 3_300_000,
  },
]

export const isOnTheBoard = (lead: CrmLead) =>
  lead.status === 'open' && !lead.archived

export const stageValuesOf = (items: readonly CrmLead[]) =>
  items.reduce<Record<string, number>>((values, lead) => {
    values[lead.stageId] = (values[lead.stageId] ?? 0) + (lead.valueCents ?? 0)
    return values
  }, {})

export const boardLeads = leads.filter(isOnTheBoard)

export const stageValues = stageValuesOf(boardLeads)

export const leadCounts = {
  all: leads.filter((lead) => !lead.archived).length,
}
