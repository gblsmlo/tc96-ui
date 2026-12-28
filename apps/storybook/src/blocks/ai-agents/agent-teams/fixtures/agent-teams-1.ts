import { bottts } from '@dicebear/collection'
import { createAvatar } from '@dicebear/core'
import type {
  AgentTeams1Agent,
  AgentTeams1Member,
  AgentTeams1Team,
} from '@tc96/blocks/ai-agents/agent-teams/agent-teams-1'

const agent = (id: string, name: string): AgentTeams1Agent => ({
  avatar: createAvatar(bottts, {
    backgroundColor: ['e5e7eb'],
    seed: id,
  }).toDataUri(),
  id,
  name,
})

const member = (id: string, name: string, role: string): AgentTeams1Member => ({
  ...agent(id, name),
  role,
})

export const agentTeams: AgentTeams1Team[] = [
  {
    activeRuns: 4,
    description:
      'Classifica os chamados, confere os reembolsos e prepara a resposta para o cliente.',
    id: 'support-desk',
    lead: agent('support-triage', 'Support Triage'),
    members: [
      member('refund-checker', 'Refund Checker', 'Reembolsos'),
      member('reply-drafter', 'Reply Drafter', 'Respostas'),
    ],
    name: 'Support Desk',
  },
  {
    activeRuns: 2,
    description:
      'Leva cada versão do pull request à produção, com testes, notas e reversão pronta.',
    id: 'release-crew',
    lead: agent('release-captain', 'Release Captain'),
    members: [
      member('code-reviewer', 'Code Reviewer', 'Revisão'),
      member('test-runner', 'Test Runner', 'Testes'),
      member('changelog-writer', 'Changelog Writer', 'Notas da versão'),
      member('deploy-guard', 'Deploy Guard', 'Implantação'),
      member('rollback-watcher', 'Rollback Watcher', 'Monitoramento'),
      member('migration-planner', 'Migration Planner', 'Banco de dados'),
    ],
    name: 'Release Crew',
  },
  {
    activeRuns: 0,
    description:
      'Acompanha concorrentes e canais e resume o que mudou na semana.',
    id: 'growth-research',
    lead: agent('market-scout', 'Market Scout'),
    members: [
      member('trend-analyst', 'Trend Analyst', 'Tendências'),
      member('campaign-reader', 'Campaign Reader', 'Campanhas'),
      member('brief-writer', 'Brief Writer', 'Resumos'),
    ],
    name: 'Growth Research',
  },
  {
    activeRuns: 1,
    description:
      'Concilia o extrato com as faturas e separa o que precisa de aprovação.',
    id: 'finance-close',
    lead: agent('ledger-keeper', 'Ledger Keeper'),
    members: [
      member('invoice-matcher', 'Invoice Matcher', 'Conciliação'),
      member('expense-auditor', 'Expense Auditor', 'Despesas'),
      member('tax-assistant', 'Tax Assistant', 'Impostos'),
      member('report-builder', 'Report Builder', 'Relatórios'),
    ],
    name: 'Finance Close',
  },
  {
    activeRuns: 0,
    description: 'Mantém a documentação de acordo com o código publicado.',
    id: 'docs-studio',
    lead: agent('docs-editor', 'Docs Editor'),
    members: [member('link-checker', 'Link Checker', 'Links e exemplos')],
    name: 'Docs Studio',
  },
  {
    activeRuns: 7,
    description:
      'Investiga alertas de produção e abre o incidente com a causa provável.',
    id: 'incident-response',
    lead: agent('incident-commander', 'Incident Commander'),
    members: [
      member('log-analyst', 'Log Analyst', 'Logs'),
      member('metrics-watcher', 'Metrics Watcher', 'Métricas'),
      member('runbook-guide', 'Runbook Guide', 'Procedimentos'),
      member('status-writer', 'Status Writer', 'Comunicação'),
    ],
    name: 'Incident Response',
  },
]
