import { legal1Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import {
  type CollectionStateOf,
  collectionType,
  defineCollection,
} from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { legalClientIds, legalOwnerIds } from './legal.ts'

type MatterKind = 'lawsuit' | 'matter'

interface Matter {
  archived: boolean
  area: 'civil' | 'consumer' | 'corporate' | 'labor' | 'tax'
  clients: string[]
  court: string | null
  id: string
  instance: string | null
  kind: MatterKind
  nextDeadline: { label: string; tone: 'danger' | 'neutral' | 'warning' } | null
  number: string | null
  ownerId: string | null
  phaseId: string
  phases: string[]
  pole: 'defendant' | 'plaintiff' | 'third_party' | null
  readOnly?: boolean
  tagIds: string[]
  title: string
}

export const mattersCollection = defineCollection({
  key: 'legal-matters',
  record: { type: collectionType<Matter>(), key: 'id', label: 'title' },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: ['all', 'matter', 'lawsuit'], saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    { id: 'kind', size: 130, hideable: true, icon: 'type' },
    { id: 'number', size: 260, hideable: true, icon: 'number' },
    { id: 'phase', sort: 'phase', size: 180, hideable: true, icon: 'phase' },
    {
      id: 'clients',
      size: 220,
      loading: 'avatar',
      hideable: true,
      icon: 'client',
    },
    {
      id: 'owner',
      sort: 'owner',
      size: 190,
      loading: 'avatar',
      hideable: true,
      icon: 'person',
    },
    { id: 'deadline', size: 170, hideable: true, icon: 'date' },
    { id: 'area', size: 150, hideable: true, icon: 'area' },
    { id: 'court', size: 200, hideable: true, icon: 'court' },
    { id: 'instance', size: 140, hideable: true, icon: 'instance' },
    { id: 'pole', size: 150, hideable: true, icon: 'pole' },
    { id: 'tags', size: 140, hideable: true, icon: 'tags' },
  ],
  sorts: ['recent', 'title', 'phase', 'owner'],
  filters: {
    stage: { options: 'phases', multiple: true, icon: 'phase' },
    owner: { options: 'people', icon: 'person' },
    pole: { options: ['plaintiff', 'defendant', 'third_party'], icon: 'pole' },
    client: { options: 'clients', icon: 'client' },
    situation: { options: ['closed', 'all'], icon: 'situation' },
    archived: { options: ['include', 'only'], icon: 'archived' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
  },
  groupings: {
    stage: {
      field: 'phaseId',
      options: 'phases',
      movable: true,
      moveWhen: { readOnly: false },
    },
    kind: { field: 'kind', options: 'kinds' },
    owner: {
      field: 'ownerId',
      options: 'people',
      movable: true,
      moveWhen: { readOnly: false },
    },
  },
  actions: {
    stage: { on: 'selection', choices: 'stageChoices', icon: 'phase' },
    owner: { on: 'selection', choices: 'people', icon: 'person' },
    tags: { on: 'selection', choices: 'tags', icon: 'tags' },
    unarchive: {
      on: 'selection',
      when: { archived: true, readOnly: false },
      icon: 'unarchive',
    },
    archive: {
      on: 'selection',
      when: { archived: false },
      icon: 'archive',
      tone: 'destructive',
    },
  },
  edits: ['phaseId', 'ownerId', 'tagIds'],
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'kind', 'number', 'phase', 'clients', 'owner'],
  },
  labels: legal1Texts.labels,
  texts: legal1Texts.texts,
})

export const matterPhases = [
  { id: 'consulta', kind: 'matter', label: 'Consulta' },
  { id: 'negociacao', kind: 'matter', label: 'Negociação' },
  {
    id: 'inicial',
    kind: 'lawsuit',
    label: 'Petição inicial',
  },
  { id: 'instrucao', kind: 'lawsuit', label: 'Instrução' },
  { id: 'sentenca', kind: 'lawsuit', label: 'Sentença' },
  { id: 'recurso', kind: 'lawsuit', label: 'Recurso' },
]

const matterPhaseIds = matterPhases.map(({ id }) => id)

export const matterKinds = (['lawsuit', 'matter'] as const).map((id) => ({
  id,
  label: legal1Texts.texts.kinds[id],
}))

export const mattersRules: CollectionRules<Matter> = {
  definition: mattersCollection,
  fields: {
    client: legalClientIds,
    phase: 'phaseId',
    situation: () => 'all',
    tags: 'tagIds',
  },
  groups: {
    kind: ['lawsuit', 'matter'],
    owner: legalOwnerIds,
    phase: matterPhaseIds,
    stage: matterPhaseIds,
  },
  inView: ({ kind }, view) => view === 'all' || kind === view,
}

export const matterTags = [
  { id: 'urgente', label: 'Urgente' },
  { id: 'estrategico', label: 'Estratégico' },
  { id: 'trabalhista', label: 'Trabalhista' },
  { id: 'tributario', label: 'Tributário' },
]

interface MatterSavedView {
  id: string
  label: string
  settings: Partial<CollectionStateOf<typeof mattersCollection>>
}

export const matterSavedViews: MatterSavedView[] = [
  {
    id: 'view-beatriz',
    label: 'Processos da Beatriz',
    settings: { filters: { owner: 'beatriz' }, view: 'lawsuit' },
  },
  {
    id: 'view-instrucao',
    label: 'Instrução e sentença',
    settings: { filters: { stage: ['instrucao', 'sentenca'] } },
  },
]

export const matters: Matter[] = [
  {
    archived: false,
    area: 'civil',
    clients: ['Moinho Santa Clara Ltda.'],
    court: 'TJSP',
    id: 'proc-501',
    instance: '1º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Faltam 2 dias úteis', tone: 'danger' },
    number: '5001234-18.2026.8.26.9001',
    ownerId: 'beatriz',
    phaseId: 'instrucao',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'plaintiff',
    tagIds: ['urgente', 'estrategico'],
    title: 'Ação de cobrança contra fornecedor de farinha',
  },
  {
    archived: false,
    area: 'labor',
    clients: ['TransVale Logística S.A.'],
    court: 'TRT-15',
    id: 'proc-502',
    instance: '1º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Faltam 5 dias úteis', tone: 'warning' },
    number: '0010457-62.2026.5.15.9002',
    ownerId: 'rafael',
    phaseId: 'inicial',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'defendant',
    tagIds: ['trabalhista'],
    title: 'Reclamação trabalhista de ex-motorista',
  },
  {
    archived: false,
    area: 'civil',
    clients: ['Helena Prado'],
    court: null,
    id: 'caso-503',
    instance: null,
    kind: 'matter',
    nextDeadline: null,
    number: null,
    ownerId: 'camila',
    phaseId: 'consulta',
    phases: ['consulta', 'negociacao'],
    pole: null,
    tagIds: [],
    title: 'Revisão de contrato de locação comercial',
  },
  {
    archived: false,
    area: 'consumer',
    clients: ['Clínica Vida Plena'],
    court: 'TJSP',
    id: 'proc-504',
    instance: '2º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Faltam 12 dias úteis', tone: 'neutral' },
    number: '1009876-40.2025.8.26.9003',
    ownerId: 'thiago',
    phaseId: 'sentenca',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'defendant',
    tagIds: ['estrategico'],
    title: 'Indenização por erro em exame laboratorial',
  },
  {
    archived: true,
    area: 'civil',
    clients: ['Otávio Meireles'],
    court: 'TJRJ',
    id: 'proc-505',
    instance: '2º grau',
    kind: 'lawsuit',
    nextDeadline: null,
    number: '0803321-09.2024.8.19.9004',
    ownerId: 'beatriz',
    phaseId: 'recurso',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'plaintiff',
    tagIds: [],
    title: 'Inventário de Lúcia Meireles',
  },
  {
    archived: false,
    area: 'tax',
    clients: ['Moinho Santa Clara Ltda.', 'Helena Prado'],
    court: null,
    id: 'caso-506',
    instance: null,
    kind: 'matter',
    nextDeadline: null,
    number: null,
    ownerId: 'rafael',
    phaseId: 'negociacao',
    phases: ['consulta', 'negociacao'],
    pole: null,
    tagIds: ['tributario'],
    title: 'Parcelamento de débito de ICMS',
  },
  {
    archived: false,
    area: 'tax',
    clients: ['TransVale Logística S.A.'],
    court: 'TRF-3',
    id: 'proc-507',
    instance: '2º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Vence hoje', tone: 'danger' },
    number: '5007712-55.2026.4.03.9005',
    ownerId: 'camila',
    phaseId: 'recurso',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'plaintiff',
    tagIds: ['urgente', 'tributario'],
    title: 'Mandado de segurança contra autuação fiscal',
  },
  {
    archived: false,
    area: 'labor',
    clients: ['Clínica Vida Plena'],
    court: 'TRT-2',
    id: 'proc-508',
    instance: '1º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Faltam 8 dias úteis', tone: 'warning' },
    number: '0021190-33.2026.5.02.9006',
    ownerId: null,
    phaseId: 'instrucao',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'defendant',
    tagIds: ['trabalhista'],
    title: 'Horas extras de equipe de enfermagem',
  },
  {
    archived: false,
    area: 'civil',
    clients: ['Otávio Meireles'],
    court: null,
    id: 'caso-509',
    instance: null,
    kind: 'matter',
    nextDeadline: null,
    number: null,
    ownerId: 'thiago',
    phaseId: 'consulta',
    phases: ['consulta', 'negociacao'],
    pole: null,
    tagIds: [],
    title: 'Planejamento sucessório da família Meireles',
  },
  {
    archived: false,
    area: 'corporate',
    clients: ['Moinho Santa Clara Ltda.'],
    court: 'TJSP',
    id: 'proc-510',
    instance: '1º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Faltam 20 dias úteis', tone: 'neutral' },
    number: '1004410-71.2026.8.26.9007',
    ownerId: 'beatriz',
    phaseId: 'inicial',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'plaintiff',
    tagIds: [],
    title: 'Rescisão de contrato de distribuição',
  },
  {
    archived: false,
    area: 'civil',
    clients: ['Helena Prado'],
    court: 'TJDFT',
    id: 'proc-511',
    instance: '1º grau',
    kind: 'lawsuit',
    nextDeadline: { label: 'Atrasado há 1 dia útil', tone: 'danger' },
    number: '0715508-27.2025.8.07.9008',
    ownerId: 'rafael',
    phaseId: 'sentenca',
    phases: ['inicial', 'instrucao', 'sentenca', 'recurso'],
    pole: 'plaintiff',
    tagIds: ['urgente'],
    title: 'Despejo por falta de pagamento',
  },
  {
    archived: false,
    area: 'corporate',
    clients: ['TransVale Logística S.A.', 'Clínica Vida Plena'],
    court: null,
    id: 'caso-512',
    instance: null,
    kind: 'matter',
    nextDeadline: null,
    number: null,
    ownerId: 'camila',
    phaseId: 'negociacao',
    phases: ['consulta', 'negociacao'],
    pole: null,
    tagIds: ['estrategico'],
    title: 'Acordo de transporte de material biológico',
  },
]

export const matterCounts = { all: 11, lawsuit: 7, matter: 4 }
