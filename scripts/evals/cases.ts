export type EvalDomain = 'lawtech' | 'fintech' | 'saas'
export type EvalLevel = 'pattern' | 'block' | 'page'

export interface EvalCase {
  id: string
  domain: EvalDomain
  level: EvalLevel
  request: string
  docs: string[]
  install: string[]
  file: string
}

function evalCase(
  id: string,
  domain: EvalDomain,
  level: EvalLevel,
  request: string,
  docs: string[],
  install: string[],
): EvalCase {
  return {
    id,
    domain,
    level,
    request,
    docs,
    install,
    file: `src/evals/${id}.tsx`,
  }
}

export const cases: EvalCase[] = [
  evalCase(
    'lawtech-pattern',
    'lawtech',
    'pattern',
    'Preciso do painel de detalhe de um processo: um resumo do registro no topo e, abaixo, os grupos de informação (partes, prazos e andamento).',
    ['record-preview', 'record-group'],
    ['record-preview', 'record-group'],
  ),
  evalCase(
    'lawtech-block',
    'lawtech',
    'block',
    'Quero a lista de prazos do escritório de advocacia, com os prazos próximos e vencidos.',
    ['legal'],
    ['legal', 'record-dialog-legal'],
  ),
  evalCase(
    'lawtech-page',
    'lawtech',
    'page',
    'Monte a página de Processos do escritório, com a lista de processos, o painel de detalhe e o diálogo de edição.',
    ['templates/lawtech/matters'],
    ['page', 'legal', 'record-dialog-legal', 'record-preview-7'],
  ),
  evalCase(
    'fintech-pattern',
    'fintech',
    'pattern',
    'Preciso de cartões de resumo financeiro: saldo, receitas, despesas e variação em relação ao mês anterior.',
    ['stats'],
    ['stats'],
  ),
  evalCase(
    'fintech-block',
    'fintech',
    'block',
    'Quero a lista de contas a receber, com vencimento, cliente, valor e situação.',
    ['finance'],
    ['finance', 'record-dialog-finance'],
  ),
  evalCase(
    'fintech-page',
    'fintech',
    'page',
    'Monte a página de Lançamentos financeiros, com os cartões de resumo, a lista de lançamentos e o painel de detalhe.',
    ['templates/fintech/entries'],
    [
      'page',
      'stats-finance',
      'finance',
      'record-dialog-finance',
      'record-preview-6',
    ],
  ),
  evalCase(
    'saas-pattern',
    'saas',
    'pattern',
    'Preciso de um quadro de pipeline de vendas em colunas por etapa, onde dá para arrastar os cartões entre as etapas.',
    ['collection'],
    ['collection'],
  ),
  evalCase(
    'saas-block',
    'saas',
    'block',
    'Quero o quadro de leads do CRM, com os leads agrupados por etapa do funil.',
    ['crm-2'],
    ['crm-2'],
  ),
  evalCase(
    'saas-page',
    'saas',
    'page',
    'Monte a página de Negócios, com o quadro de negócios, o painel de detalhe e o diálogo de edição.',
    ['templates/saas/deals'],
    ['page', 'crm-2', 'record-dialog-3', 'record-preview-3'],
  ),
]
