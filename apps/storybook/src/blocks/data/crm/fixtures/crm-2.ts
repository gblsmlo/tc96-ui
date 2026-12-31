import { crm2Texts } from '@tc96/locales/pt-BR/blocks/data/crm'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { StatusCategory } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { crmOwners } from './crm.ts'

export type RelatedKind = 'comment' | 'document' | 'task'

export interface Lead {
  archived: boolean
  closeDate: string | null
  closeDateOverdue?: boolean
  company: string | null
  contact: string | null
  editable: boolean
  id: string
  nextAction: string | null
  nextActionAt: string | null
  nextActionOverdue?: boolean
  origin: keyof typeof crm2Texts.labels.options.origin
  ownerId: string | null
  relatedCounts: Readonly<Record<RelatedKind, number>>
  stageId: string
  summary: string
  tagIds: string[]
  title: string
  valueCents: number | null
}

export const leadOrigins = [
  'referral',
  'website',
  'social-media',
  'paid-ads',
  'event',
  'existing-client',
  'other',
] as const

export const leadsCollection = defineCollection({
  key: 'crm-leads',
  record: { type: collectionType<Lead>(), key: 'id', label: 'title' },
  layouts: {
    kanban: {
      groupBy: 'stage',
      fields: [
        { id: 'company' },
        { id: 'value' },
        { id: 'closeDate' },
        { id: 'nextAction' },
        { id: 'nextActionAt' },
      ],
    },
    datatable: true,
    list: {
      fields: [
        { id: 'company', width: 'w-40' },
        { id: 'contact', width: 'w-40' },
        { id: 'stage', width: 'w-44' },
        { id: 'origin', width: 'w-32' },
        { id: 'nextActionAt', width: 'w-24' },
        { id: 'value', width: 'w-24' },
        { id: 'owner', width: 'w-36' },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 280, loading: 'text' },
    { id: 'stage', size: 180, loading: 'badge', icon: 'stage' },
    { id: 'value', sort: 'value', size: 130, loading: 'text', icon: 'value' },
    { id: 'closeDate', size: 140, loading: 'text', icon: 'closeDate' },
    { id: 'company', size: 200, loading: 'text', icon: 'company' },
    { id: 'contact', size: 180, loading: 'text', icon: 'contact' },
    { id: 'owner', size: 170, loading: 'avatar', icon: 'owner' },
    { id: 'nextAction', size: 240, loading: 'text', icon: 'nextAction' },
    { id: 'nextActionAt', size: 140, loading: 'text', icon: 'date' },
    { id: 'origin', size: 160, loading: 'text', icon: 'origin' },
  ],
  sorts: ['created', 'updated', 'next-action', 'close-date', 'value'],
  filters: {
    stage: { options: 'stages', icon: 'stage' },
    owner: { options: 'owners', icon: 'owner' },
    origin: { options: leadOrigins, icon: 'origin' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    archived: { options: ['include', 'only'], icon: 'archived' },
  },
  groupings: {
    stage: {
      field: 'stageId',
      options: 'stageColumns',
      movable: true,
      moveWhen: { archived: false, editable: true },
    },
    owner: { field: 'ownerId', options: 'ownerColumns' },
    origin: { field: 'origin', options: 'originColumns' },
  },
  actions: {
    stage: {
      on: 'selection',
      choices: 'stages',
      icon: 'move',
      when: { archived: false, editable: true },
    },
    owner: {
      on: 'selection',
      choices: 'owners',
      icon: 'owner',
      when: { editable: true },
    },
    archive: {
      on: 'selection',
      icon: 'archive',
      when: { archived: false, editable: true },
    },
  },
  edits: ['stageId', 'origin', 'ownerId'],
  events: {
    createInStage: collectionType<string>(),
    createRelated: collectionType<{ id: string; kind: RelatedKind }>(),
    viewRelated: collectionType<{ id: string; kind: RelatedKind }>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'created', direction: 'desc' } },
  labels: crm2Texts.labels,
  texts: crm2Texts.texts,
})

interface LeadStage {
  category: StatusCategory
  id: string
  inactive?: boolean
  label: string
}

export const leadStages: LeadStage[] = [
  { id: 'novo', label: 'Novo contato', category: 'backlog' },
  { id: 'qualificacao', label: 'Qualificação', category: 'todo' },
  { id: 'reuniao', label: 'Reunião agendada', category: 'in-progress' },
  { id: 'proposta', label: 'Proposta enviada', category: 'in-review' },
  { id: 'negociacao', label: 'Negociação', category: 'in-review' },
  { id: 'contrato', label: 'Contrato', category: 'done' },
  { id: 'triagem', inactive: true, label: 'Triagem', category: 'backlog' },
]

export const leadTags = [
  { id: 'quente', label: 'Quente' },
  { id: 'recorrente', label: 'Recorrente' },
  { id: 'grande-conta', label: 'Grande conta' },
  { id: 'parceiro', label: 'Parceiro' },
]

export const leadsRules: CollectionRules<Lead> = {
  definition: leadsCollection,
  fields: {
    'close-date': 'closeDate',
    created: 'id',
    'next-action': 'nextActionAt',
    tags: 'tagIds',
    updated: 'id',
    value: 'valueCents',
  },
  groups: {
    origin: leadOrigins,
    owner: crmOwners.map(({ id }) => id),
    stage: leadStages.map(({ id }) => id),
  },
}

const optionOf = ({ id, label }: { id: string; label: string }) => ({
  id,
  label,
})

export function leadCatalogs(leads: readonly Lead[]) {
  const holds = (field: 'origin' | 'ownerId' | 'stageId', id: string) =>
    leads.some((lead) => lead[field] === id)
  return {
    originColumns: leadOrigins
      .filter((id) => holds('origin', id))
      .map((id) => ({ id, label: crm2Texts.labels.options.origin[id] })),
    ownerColumns: crmOwners
      .filter(({ id }) => holds('ownerId', id))
      .map(optionOf),
    owners: crmOwners,
    stageColumns: leadStages
      .filter(({ id, inactive }) => !inactive || holds('stageId', id))
      .map(optionOf),
    stages: leadStages.filter(({ inactive }) => !inactive).map(optionOf),
    tags: leadTags,
  }
}

export interface LeadTotals {
  origin: Partial<Record<string, number>>
  owner: Partial<Record<string, number>>
  stage: Partial<Record<string, number>>
}

export function leadTotals(leads: readonly Lead[]) {
  const totals: LeadTotals = { origin: {}, owner: {}, stage: {} }
  const add = (group: keyof LeadTotals, id: string, cents: number) => {
    totals[group][id] = (totals[group][id] ?? 0) + cents
  }
  for (const { origin, ownerId, stageId, valueCents } of leads) {
    add('origin', origin, valueCents ?? 0)
    add('owner', ownerId ?? 'none', valueCents ?? 0)
    add('stage', stageId, valueCents ?? 0)
  }
  return totals
}

export const leadSavedViews = [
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
] as const

export const leads: Lead[] = [
  {
    id: 'plano-anual',
    title: 'Plano anual de gestão',
    summary:
      'Plano anual com implantação em duas unidades. A diretoria decide até o fim de novembro.',
    company: 'Exemplo Alimentos',
    contact: 'Marta Vilela',
    stageId: 'proposta',
    origin: 'referral',
    ownerId: 'bruno',
    valueCents: 4_800_000,
    closeDate: '2026-11-30',
    nextAction: 'Ligar para Marta sobre a proposta',
    nextActionAt: '2026-11-18',
    relatedCounts: { comment: 1, document: 1, task: 1 },
    tagIds: ['quente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-201',
    title: 'Implantação de ERP na Padaria Pão Dourado',
    summary:
      'Padaria com três lojas que emite notas à mão. Quer um ERP para juntar vendas, estoque e financeiro.',
    company: 'Padaria Pão Dourado',
    contact: 'Carla Mendes',
    stageId: 'qualificacao',
    origin: 'referral',
    ownerId: 'marina',
    valueCents: 1_850_000,
    closeDate: '2026-12-18',
    nextAction: 'Ligar para entender o volume de notas',
    nextActionAt: '2026-11-27',
    relatedCounts: { comment: 1, document: 0, task: 1 },
    tagIds: ['quente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-202',
    title: 'Plano anual para a Clínica Sorriso Leve',
    summary:
      'Clínica com seis dentistas. Pediu o plano anual com desconto e suporte no horário comercial.',
    company: 'Clínica Sorriso Leve',
    contact: 'Renato Faria',
    stageId: 'proposta',
    origin: 'website',
    ownerId: 'joao',
    valueCents: 960_000,
    closeDate: '2026-12-05',
    nextAction: 'Enviar a proposta revisada',
    nextActionAt: '2026-11-20',
    nextActionOverdue: true,
    relatedCounts: { comment: 2, document: 1, task: 2 },
    tagIds: ['recorrente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-203',
    title: 'Expansão de licenças da TransVale',
    summary:
      'Cliente há dois anos. Quer passar de 40 para 120 licenças e incluir a filial de Santos.',
    company: 'TransVale Logística S.A.',
    contact: 'Gustavo Rezende',
    stageId: 'negociacao',
    origin: 'existing-client',
    ownerId: 'lucas',
    valueCents: 4_200_000,
    closeDate: '2026-12-11',
    nextAction: 'Reunião com o financeiro',
    nextActionAt: '2026-12-02',
    relatedCounts: { comment: 3, document: 2, task: 3 },
    tagIds: ['grande-conta', 'recorrente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-204',
    title: 'Consultoria de marketing para o Café Serra Azul',
    summary:
      'Cafeteria nova que quer atrair clientes do bairro. Ainda não definiu quanto pode investir.',
    company: 'Café Serra Azul',
    contact: 'Beatriz Lima',
    stageId: 'novo',
    origin: 'social-media',
    ownerId: 'marina',
    valueCents: null,
    closeDate: null,
    nextAction: null,
    nextActionAt: null,
    relatedCounts: { comment: 4, document: 0, task: 0 },
    tagIds: [],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-205',
    title: 'Treinamento da equipe da Construtora Horizonte',
    summary:
      'Equipe de 25 pessoas que começou a usar o sistema. Quer dois dias de treinamento no escritório.',
    company: 'Construtora Horizonte',
    contact: null,
    stageId: 'reuniao',
    origin: 'event',
    ownerId: 'ana',
    valueCents: 1_200_000,
    closeDate: '2026-12-15',
    nextAction: 'Confirmar a pauta da reunião',
    nextActionAt: '2026-11-26',
    relatedCounts: { comment: 0, document: 1, task: 1 },
    tagIds: ['quente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-206',
    title: 'Migração de dados da Ótica Visão Clara',
    summary:
      'Ótica que guarda os clientes em planilhas. Precisa migrar os dados sem parar as vendas.',
    company: 'Ótica Visão Clara',
    contact: 'Paulo Henrique',
    stageId: 'qualificacao',
    origin: 'paid-ads',
    ownerId: 'joao',
    valueCents: 380_000,
    closeDate: '2026-11-16',
    closeDateOverdue: true,
    nextAction: 'Pedir a planilha de clientes atual',
    nextActionAt: '2026-11-18',
    nextActionOverdue: true,
    relatedCounts: { comment: 1, document: 2, task: 2 },
    tagIds: [],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-207',
    title: 'Integração com marketplace da Loja Bela Casa',
    summary:
      'Loja de decoração que vende em dois marketplaces. Quer o estoque atualizado em um só lugar.',
    company: 'Loja Bela Casa',
    contact: 'Sandra Melo',
    stageId: 'proposta',
    origin: 'referral',
    ownerId: 'lucas',
    valueCents: 2_750_000,
    closeDate: '2026-12-22',
    nextAction: 'Aguardar o retorno do sócio',
    nextActionAt: '2026-11-29',
    relatedCounts: { comment: 2, document: 0, task: 3 },
    tagIds: ['parceiro'],
    archived: false,
    editable: false,
  },
  {
    id: 'lead-208',
    title: 'Suporte dedicado para a Escola Pequeno Saber',
    summary:
      'Escola que já usa o produto. Quer um contato fixo para o período de matrículas.',
    company: 'Escola Pequeno Saber',
    contact: 'Fernanda Rocha',
    stageId: 'contrato',
    origin: 'website',
    ownerId: 'ana',
    valueCents: 640_000,
    closeDate: '2026-11-30',
    nextAction: 'Enviar o contrato para assinatura',
    nextActionAt: '2026-11-28',
    relatedCounts: { comment: 3, document: 1, task: 0 },
    tagIds: ['recorrente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-209',
    title: 'Piloto de BI para a Rede Farmavida',
    summary:
      'Rede com 60 farmácias. Quer testar os painéis em cinco lojas antes de levar às outras.',
    company: 'Rede Farmavida',
    contact: 'Tiago Fonseca',
    stageId: 'negociacao',
    origin: 'event',
    ownerId: 'marina',
    valueCents: 5_100_000,
    closeDate: '2027-01-20',
    nextAction: 'Apresentar o piloto à diretoria',
    nextActionAt: '2026-12-04',
    relatedCounts: { comment: 4, document: 2, task: 1 },
    tagIds: ['grande-conta', 'quente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-210',
    title: 'Renovação da Academia Movimento',
    summary:
      'Contrato termina no próximo mês. A academia quer manter o plano e rever o preço.',
    company: 'Academia Movimento',
    contact: null,
    stageId: 'novo',
    origin: 'existing-client',
    ownerId: null,
    valueCents: 720_000,
    closeDate: null,
    nextAction: null,
    nextActionAt: null,
    relatedCounts: { comment: 0, document: 0, task: 2 },
    tagIds: ['recorrente'],
    archived: false,
    editable: true,
  },
  {
    id: 'lead-211',
    title: 'Site institucional do Hotel Mar Azul',
    summary:
      'Pediu um site com reservas e fechou com outro fornecedor pelo prazo.',
    company: 'Hotel Mar Azul',
    contact: null,
    stageId: 'qualificacao',
    origin: 'other',
    ownerId: 'joao',
    valueCents: 290_000,
    closeDate: null,
    nextAction: null,
    nextActionAt: null,
    relatedCounts: { comment: 1, document: 1, task: 3 },
    tagIds: [],
    archived: true,
    editable: true,
  },
  {
    id: 'lead-212',
    title: 'Automação de cobranças da Distribuidora Norte',
    summary:
      'Distribuidora que cobra os clientes por telefone. Adiou o projeto por falta de verba.',
    company: 'Distribuidora Norte',
    contact: 'Ricardo Alves',
    stageId: 'triagem',
    origin: 'referral',
    ownerId: 'lucas',
    valueCents: 3_300_000,
    closeDate: null,
    nextAction: null,
    nextActionAt: null,
    relatedCounts: { comment: 2, document: 2, task: 0 },
    tagIds: [],
    archived: true,
    editable: true,
  },
]
