import { agents1Texts } from '@tc96/locales/pt-BR/blocks/data/agents'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'
import {
  agentPeople,
  type AgentPerson,
  type AgentStatus,
  agentStatuses,
} from './agents.ts'

interface AgentReference {
  id: string
  label: string
}

interface AgentRecord {
  description: string
  id: string
  lastRunAt: string | null
  model: string
  name: string
  owner: AgentPerson
  pausable: boolean
  runtime: AgentReference
  status: AgentStatus
  successRate: number | null
  team: AgentReference
}

export const agents1Collection = defineCollection({
  key: 'agents-1',
  record: { type: collectionType<AgentRecord>(), key: 'id', label: 'name' },
  layouts: { datatable: true },
  columns: [
    { id: 'agent', size: 215, grow: true, sort: 'agent', loading: 'avatar' },
    {
      id: 'status',
      size: 165,
      sort: 'status',
      hideable: true,
      loading: 'badge',
    },
    { id: 'runtime', size: 210, hideable: true, loading: 'text' },
    { id: 'model', size: 145, hideable: true, loading: 'text' },
    {
      id: 'owner',
      size: 160,
      sort: 'owner',
      hideable: true,
      loading: 'avatar',
    },
    { id: 'team', size: 110, hideable: true, loading: 'text' },
    {
      id: 'lastRun',
      size: 190,
      sort: 'lastRun',
      hideable: true,
      loading: 'text',
    },
    {
      id: 'successRate',
      size: 165,
      sort: 'successRate',
      hideable: true,
      loading: 'text',
    },
  ],
  sorts: ['agent', 'status', 'owner', 'lastRun', 'successRate'],
  filters: {
    status: { options: agentStatuses, icon: 'status' },
    runtime: { options: 'runtimes', icon: 'runtime' },
    owner: { options: 'owners', icon: 'owner' },
    team: { options: 'teams', icon: 'team' },
  },
  actions: {
    pause: { on: 'selection', icon: 'pause', when: { pausable: true } },
    archive: { on: 'selection', icon: 'archive', tone: 'destructive' },
  },
  create: {},
  density: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  selection: true,
  defaults: { pageSize: 20, sort: { id: 'lastRun', direction: 'desc' } },
  labels: agents1Texts.labels,
  texts: agents1Texts.texts,
})

export const agents1Rules: CollectionRules<AgentRecord> = {
  definition: agents1Collection,
  fields: {
    agent: 'name',
    lastRun: 'lastRunAt',
    owner: ({ owner }) => owner.id,
    runtime: ({ runtime }) => runtime.id,
    team: ({ team }) => team.id,
  },
}

const agentRuntimes = {
  cloudSp: { id: 'cloud-sp', label: 'Cloud sandbox · sa-east' },
  cloudUs: { id: 'cloud-us', label: 'Cloud sandbox · us-east' },
  codex: { id: 'codex-linux', label: 'Codex · build-linux-02' },
  macbook: { id: 'claude-macbook', label: 'Claude Code · macbook-pro' },
}

const agentTeams = {
  engineering: { id: 'engineering', label: 'Engenharia' },
  finance: { id: 'finance', label: 'Financeiro' },
  growth: { id: 'growth', label: 'Crescimento' },
  product: { id: 'product', label: 'Produto' },
  support: { id: 'support', label: 'Suporte' },
}

export const agentCatalogs = {
  owners: [
    agentPeople.camila,
    agentPeople.bruno,
    agentPeople.ana,
    agentPeople.helena,
    agentPeople.diego,
  ],
  runtimes: [
    agentRuntimes.cloudUs,
    agentRuntimes.macbook,
    agentRuntimes.cloudSp,
    agentRuntimes.codex,
  ],
  teams: [
    agentTeams.support,
    agentTeams.engineering,
    agentTeams.product,
    agentTeams.finance,
    agentTeams.growth,
  ],
}

export const agents: readonly AgentRecord[] = [
  {
    description: 'Classifica os chamados e sugere a primeira resposta',
    id: 'support-triage',
    lastRunAt: '2026-12-28T13:42:00Z',
    model: 'Claude Haiku 5.5',
    name: 'Support Triage',
    owner: agentPeople.camila,
    pausable: true,
    runtime: agentRuntimes.cloudUs,
    status: 'running',
    successRate: 0.97,
    team: agentTeams.support,
  },
  {
    description: 'Revisa pull requests e aponta erros antes do merge',
    id: 'pr-reviewer',
    lastRunAt: '2026-12-28T13:18:00Z',
    model: 'Claude Opus 5.6',
    name: 'PR Reviewer',
    owner: agentPeople.bruno,
    pausable: true,
    runtime: agentRuntimes.macbook,
    status: 'running',
    successRate: 0.94,
    team: agentTeams.engineering,
  },
  {
    description: 'Escreve as notas de versão a partir dos commits',
    id: 'release-notes-writer',
    lastRunAt: '2026-12-26T18:05:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Release Notes Writer',
    owner: agentPeople.ana,
    pausable: true,
    runtime: agentRuntimes.cloudUs,
    status: 'idle',
    successRate: 1,
    team: agentTeams.product,
  },
  {
    description: 'Concilia o extrato com os lançamentos do mês',
    id: 'invoice-matcher',
    lastRunAt: '2026-12-28T09:00:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Invoice Matcher',
    owner: agentPeople.helena,
    pausable: true,
    runtime: agentRuntimes.cloudSp,
    status: 'failed',
    successRate: 0.71,
    team: agentTeams.finance,
  },
  {
    description: 'Pesquisa a empresa e prepara a primeira reunião',
    id: 'lead-researcher',
    lastRunAt: '2026-12-27T20:31:00Z',
    model: 'GPT-5',
    name: 'Lead Researcher',
    owner: agentPeople.diego,
    pausable: true,
    runtime: agentRuntimes.cloudUs,
    status: 'idle',
    successRate: 0.89,
    team: agentTeams.growth,
  },
  {
    description: 'Atualiza dependências e abre um pull request por pacote',
    id: 'dependency-updater',
    lastRunAt: '2026-12-22T06:00:00Z',
    model: 'GPT-5 Codex',
    name: 'Dependency Updater',
    owner: agentPeople.bruno,
    pausable: false,
    runtime: agentRuntimes.codex,
    status: 'paused',
    successRate: 0.82,
    team: agentTeams.engineering,
  },
  {
    description: 'Investiga alertas e resume a causa provável',
    id: 'incident-investigator',
    lastRunAt: '2026-12-28T04:17:00Z',
    model: 'Claude Opus 5.6',
    name: 'Incident Investigator',
    owner: agentPeople.bruno,
    pausable: true,
    runtime: agentRuntimes.cloudSp,
    status: 'idle',
    successRate: 0.91,
    team: agentTeams.engineering,
  },
  {
    description: 'Mantém a central de ajuda igual ao produto',
    id: 'docs-keeper',
    lastRunAt: '2026-12-27T11:48:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Docs Keeper',
    owner: agentPeople.ana,
    pausable: true,
    runtime: agentRuntimes.macbook,
    status: 'idle',
    successRate: 0.96,
    team: agentTeams.product,
  },
  {
    description: 'Agrupa os comentários de clientes por tema',
    id: 'feedback-analyst',
    lastRunAt: '2026-12-28T12:55:00Z',
    model: 'Gemini 2.5 Pro',
    name: 'Feedback Analyst',
    owner: agentPeople.ana,
    pausable: true,
    runtime: agentRuntimes.cloudUs,
    status: 'running',
    successRate: 0.88,
    team: agentTeams.product,
  },
  {
    description: 'Transforma perguntas em consultas SQL e gráficos',
    id: 'data-analyst',
    lastRunAt: '2026-12-27T16:20:00Z',
    model: 'Claude Opus 5.6',
    name: 'Data Analyst',
    owner: agentPeople.helena,
    pausable: true,
    runtime: agentRuntimes.cloudSp,
    status: 'idle',
    successRate: 0.93,
    team: agentTeams.finance,
  },
  {
    description: 'Escreve variações de anúncio no tom da marca',
    id: 'campaign-copywriter',
    lastRunAt: '2026-12-19T14:10:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Campaign Copywriter',
    owner: agentPeople.diego,
    pausable: false,
    runtime: agentRuntimes.cloudUs,
    status: 'paused',
    successRate: 0.85,
    team: agentTeams.growth,
  },
  {
    description: 'Cria testes para o código que ainda não tem cobertura',
    id: 'test-writer',
    lastRunAt: null,
    model: 'GPT-5 Codex',
    name: 'Test Writer',
    owner: agentPeople.ana,
    pausable: true,
    runtime: agentRuntimes.codex,
    status: 'idle',
    successRate: null,
    team: agentTeams.engineering,
  },
]
