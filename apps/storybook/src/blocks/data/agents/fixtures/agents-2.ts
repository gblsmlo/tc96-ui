import { agents2Texts } from '@tc96/locales/pt-BR/blocks/data/agents'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'
import {
  agentPeople,
  type AgentPerson,
  type AgentStatus,
  agentStatuses,
} from './agents.ts'

interface MyAgent {
  description: string
  id: string
  lastConversationAt: string | null
  model: string
  name: string
  pinned: boolean
  sharedBy: AgentPerson | null
  status: AgentStatus
}

export const agents2Collection = defineCollection({
  key: 'agents-2',
  record: {
    type: collectionType<MyAgent>(),
    key: 'id',
    label: 'name',
    pin: { field: 'pinned' },
  },
  layouts: {
    gallery: {
      columns: 4,
      loading: { density: 'compact', eyebrow: false, footerSeparator: false },
    },
  },
  views: { all: true, items: ['created', 'shared'] },
  columns: [
    { id: 'agent', size: 300, loading: 'avatar' },
    { id: 'status', size: 140, loading: 'badge' },
    { id: 'model', size: 150, loading: 'text' },
    { id: 'lastConversation', size: 220, loading: 'text' },
  ],
  sorts: ['recent', 'name'],
  filters: { status: { options: agentStatuses, icon: 'status' } },
  events: { startConversation: collectionType<string>() },
  pagination: true,
  pageSizes: [12, 24, 48],
  savePreference: true,
  defaults: { pageSize: 12, sort: { id: 'recent', direction: 'desc' } },
  labels: agents2Texts.labels,
  texts: agents2Texts.texts,
})

export const agents2Rules: CollectionRules<MyAgent> = {
  definition: agents2Collection,
  fields: { recent: 'lastConversationAt' },
  inView: ({ sharedBy }, view) => (view === 'shared') === (sharedBy !== null),
}

export const myAgentCounts = { all: 10, created: 4, shared: 6 }

export const myAgents: readonly MyAgent[] = [
  {
    description: 'Classifica os chamados e sugere a primeira resposta',
    id: 'support-triage',
    lastConversationAt: '2026-12-23T09:30:00Z',
    model: 'Claude Haiku 5.5',
    name: 'Support Triage',
    pinned: false,
    sharedBy: agentPeople.camila,
    status: 'running',
  },
  {
    description: 'Revisa pull requests e aponta erros antes do merge',
    id: 'pr-reviewer',
    lastConversationAt: '2026-12-28T10:18:00Z',
    model: 'Claude Opus 5.6',
    name: 'PR Reviewer',
    pinned: true,
    sharedBy: agentPeople.bruno,
    status: 'running',
  },
  {
    description: 'Escreve as notas de versão a partir dos commits',
    id: 'release-notes-writer',
    lastConversationAt: '2026-12-26T18:05:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Release Notes Writer',
    pinned: true,
    sharedBy: null,
    status: 'idle',
  },
  {
    description: 'Pesquisa a empresa e prepara a primeira reunião',
    id: 'lead-researcher',
    lastConversationAt: '2026-12-18T17:40:00Z',
    model: 'GPT-5',
    name: 'Lead Researcher',
    pinned: false,
    sharedBy: agentPeople.diego,
    status: 'idle',
  },
  {
    description: 'Investiga alertas e resume a causa provável',
    id: 'incident-investigator',
    lastConversationAt: '2026-12-15T10:02:00Z',
    model: 'Claude Opus 5.6',
    name: 'Incident Investigator',
    pinned: false,
    sharedBy: agentPeople.bruno,
    status: 'idle',
  },
  {
    description: 'Mantém a central de ajuda igual ao produto',
    id: 'docs-keeper',
    lastConversationAt: '2026-12-26T11:48:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Docs Keeper',
    pinned: false,
    sharedBy: null,
    status: 'idle',
  },
  {
    description: 'Agrupa os comentários de clientes por tema',
    id: 'feedback-analyst',
    lastConversationAt: '2026-12-28T12:55:00Z',
    model: 'Gemini 2.5 Pro',
    name: 'Feedback Analyst',
    pinned: false,
    sharedBy: null,
    status: 'running',
  },
  {
    description: 'Transforma perguntas em consultas SQL e gráficos',
    id: 'data-analyst',
    lastConversationAt: '2026-12-27T16:20:00Z',
    model: 'Claude Opus 5.6',
    name: 'Data Analyst',
    pinned: false,
    sharedBy: agentPeople.helena,
    status: 'idle',
  },
  {
    description: 'Escreve variações de anúncio no tom da marca',
    id: 'campaign-copywriter',
    lastConversationAt: null,
    model: 'Claude Sonnet 5.6',
    name: 'Campaign Copywriter',
    pinned: false,
    sharedBy: agentPeople.diego,
    status: 'paused',
  },
  {
    description: 'Cria testes para o código que ainda não tem cobertura',
    id: 'test-writer',
    lastConversationAt: null,
    model: 'GPT-5 Codex',
    name: 'Test Writer',
    pinned: false,
    sharedBy: null,
    status: 'idle',
  },
]
