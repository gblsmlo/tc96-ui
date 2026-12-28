import type { Agent } from '@tc96/blocks/data/agents/agents-1'
import type { MyAgent } from '@tc96/blocks/data/agents/agents-2'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const person = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

const people = {
  ana: person('ana', 'Ana Souza'),
  bruno: person('bruno', 'Bruno Tavares'),
  camila: person('camila', 'Camila Duarte'),
  diego: person('diego', 'Diego Farias'),
  helena: person('helena', 'Helena Prado'),
}

const runtimes = {
  cloudSp: { id: 'cloud-sp', label: 'Cloud sandbox · sa-east' },
  cloudUs: { id: 'cloud-us', label: 'Cloud sandbox · us-east' },
  codex: { id: 'codex-linux', label: 'Codex · build-linux-02' },
  macbook: { id: 'claude-macbook', label: 'Claude Code · macbook-pro' },
}

const teams = {
  engineering: { id: 'engineering', label: 'Engenharia' },
  finance: { id: 'finance', label: 'Financeiro' },
  growth: { id: 'growth', label: 'Crescimento' },
  product: { id: 'product', label: 'Produto' },
  support: { id: 'support', label: 'Suporte' },
}

export const agents: Agent[] = [
  {
    description: 'Classifica os chamados e sugere a primeira resposta',
    id: 'support-triage',
    lastRunAt: '2026-12-28T13:42:00Z',
    model: 'Claude Haiku 5.5',
    name: 'Support Triage',
    owner: people.camila,
    runtime: runtimes.cloudUs,
    status: 'running',
    successRate: 0.97,
    team: teams.support,
  },
  {
    description: 'Revisa pull requests e aponta erros antes do merge',
    id: 'pr-reviewer',
    lastRunAt: '2026-12-28T13:18:00Z',
    model: 'Claude Opus 5.6',
    name: 'PR Reviewer',
    owner: people.bruno,
    runtime: runtimes.macbook,
    status: 'running',
    successRate: 0.94,
    team: teams.engineering,
  },
  {
    description: 'Escreve as notas de versão a partir dos commits',
    id: 'release-notes-writer',
    lastRunAt: '2026-12-26T18:05:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Release Notes Writer',
    owner: people.ana,
    runtime: runtimes.cloudUs,
    status: 'idle',
    successRate: 1,
    team: teams.product,
  },
  {
    description: 'Concilia o extrato com os lançamentos do mês',
    id: 'invoice-matcher',
    lastRunAt: '2026-12-28T09:00:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Invoice Matcher',
    owner: people.helena,
    runtime: runtimes.cloudSp,
    status: 'failed',
    successRate: 0.71,
    team: teams.finance,
  },
  {
    description: 'Pesquisa a empresa e prepara a primeira reunião',
    id: 'lead-researcher',
    lastRunAt: '2026-12-27T20:31:00Z',
    model: 'GPT-5',
    name: 'Lead Researcher',
    owner: people.diego,
    runtime: runtimes.cloudUs,
    status: 'idle',
    successRate: 0.89,
    team: teams.growth,
  },
  {
    description: 'Atualiza dependências e abre um pull request por pacote',
    id: 'dependency-updater',
    lastRunAt: '2026-12-22T06:00:00Z',
    model: 'GPT-5 Codex',
    name: 'Dependency Updater',
    owner: people.bruno,
    runtime: runtimes.codex,
    status: 'paused',
    successRate: 0.82,
    team: teams.engineering,
  },
  {
    description: 'Investiga alertas e resume a causa provável',
    id: 'incident-investigator',
    lastRunAt: '2026-12-28T04:17:00Z',
    model: 'Claude Opus 5.6',
    name: 'Incident Investigator',
    owner: people.bruno,
    runtime: runtimes.cloudSp,
    status: 'idle',
    successRate: 0.91,
    team: teams.engineering,
  },
  {
    description: 'Mantém a central de ajuda igual ao produto',
    id: 'docs-keeper',
    lastRunAt: '2026-12-27T11:48:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Docs Keeper',
    owner: people.ana,
    runtime: runtimes.macbook,
    status: 'idle',
    successRate: 0.96,
    team: teams.product,
  },
  {
    description: 'Agrupa os comentários de clientes por tema',
    id: 'feedback-analyst',
    lastRunAt: '2026-12-28T12:55:00Z',
    model: 'Gemini 2.5 Pro',
    name: 'Feedback Analyst',
    owner: people.ana,
    runtime: runtimes.cloudUs,
    status: 'running',
    successRate: 0.88,
    team: teams.product,
  },
  {
    description: 'Transforma perguntas em consultas SQL e gráficos',
    id: 'data-analyst',
    lastRunAt: '2026-12-27T16:20:00Z',
    model: 'Claude Opus 5.6',
    name: 'Data Analyst',
    owner: people.helena,
    runtime: runtimes.cloudSp,
    status: 'idle',
    successRate: 0.93,
    team: teams.finance,
  },
  {
    description: 'Escreve variações de anúncio no tom da marca',
    id: 'campaign-copywriter',
    lastRunAt: '2026-12-19T14:10:00Z',
    model: 'Claude Sonnet 5.6',
    name: 'Campaign Copywriter',
    owner: people.diego,
    runtime: runtimes.cloudUs,
    status: 'paused',
    successRate: 0.85,
    team: teams.growth,
  },
  {
    description: 'Cria testes para o código que ainda não tem cobertura',
    id: 'test-writer',
    lastRunAt: null,
    model: 'GPT-5 Codex',
    name: 'Test Writer',
    owner: people.ana,
    runtime: runtimes.codex,
    status: 'idle',
    successRate: null,
    team: teams.engineering,
  },
].map((agent) => ({ ...agent, openable: true }) as Agent)

const currentPerson = people.ana.id

const lastConversations: Readonly<Record<string, string>> = {
  'data-analyst': '2026-12-27T16:20:00Z',
  'docs-keeper': '2026-12-26T11:48:00Z',
  'feedback-analyst': '2026-12-28T12:55:00Z',
  'incident-investigator': '2026-12-15T10:02:00Z',
  'lead-researcher': '2026-12-18T17:40:00Z',
  'pr-reviewer': '2026-12-28T10:18:00Z',
  'release-notes-writer': '2026-12-26T18:05:00Z',
  'support-triage': '2026-12-23T09:30:00Z',
}

const pinned = new Set(['pr-reviewer', 'release-notes-writer'])

const notShared = new Set(['invoice-matcher', 'dependency-updater'])

export const myAgents: MyAgent[] = agents
  .filter(({ id }) => !notShared.has(id))
  .map(
    ({ description, id, model, name, openable, owner, status }): MyAgent => ({
      description,
      id,
      lastConversationAt: lastConversations[id] ?? null,
      model,
      name,
      openable,
      pinned: pinned.has(id),
      sharedBy: owner.id === currentPerson ? null : owner,
      status,
    }),
  )
