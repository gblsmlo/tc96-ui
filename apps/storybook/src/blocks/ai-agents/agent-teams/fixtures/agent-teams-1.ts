import { bottts } from '@dicebear/collection'
import { createAvatar } from '@dicebear/core'

const agent = (id: string, name: string) => ({
  avatar: createAvatar(bottts, {
    backgroundColor: ['e5e7eb'],
    seed: id,
  }).toDataUri(),
  id,
  name,
})

const member = (id: string, name: string, role: string) => ({
  ...agent(id, name),
  role,
})

export const agentTeams = [
  {
    activeRuns: 4,
    agentCount: 3,
    description:
      'Classifica os chamados, confere os reembolsos e prepara a resposta para o cliente.',
    hiddenAgents: 0,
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
    agentCount: 7,
    description:
      'Leva cada versão do pull request à produção, com testes, notas e reversão pronta.',
    hiddenAgents: 3,
    id: 'release-crew',
    lead: agent('release-captain', 'Release Captain'),
    members: [
      member('code-reviewer', 'Code Reviewer', 'Revisão'),
      member('test-runner', 'Test Runner', 'Testes'),
      member('changelog-writer', 'Changelog Writer', 'Notas da versão'),
    ],
    name: 'Release Crew',
  },
  {
    activeRuns: 0,
    agentCount: 4,
    description:
      'Acompanha concorrentes e canais e resume o que mudou na semana.',
    hiddenAgents: 0,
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
    agentCount: 5,
    description:
      'Concilia o extrato com as faturas e separa o que precisa de aprovação.',
    hiddenAgents: 0,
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
    agentCount: 2,
    description: 'Mantém a documentação de acordo com o código publicado.',
    hiddenAgents: 0,
    id: 'docs-studio',
    lead: agent('docs-editor', 'Docs Editor'),
    members: [member('link-checker', 'Link Checker', 'Links e exemplos')],
    name: 'Docs Studio',
  },
  {
    activeRuns: 7,
    agentCount: 5,
    description:
      'Investiga alertas de produção e abre o incidente com a causa provável.',
    hiddenAgents: 0,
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
