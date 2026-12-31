import type { TextTree } from '@tc96/core/texts'
import type { FinanceWidget1Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-1'
import type { FinanceWidget10Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-10/types'
import type { FinanceWidget2Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-2'
import type { FinanceWidget3Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-3'
import type { FinanceWidget4Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-4'
import type { FinanceWidget5Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-5'
import type { FinanceWidget6Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-6'
import { vocabulary } from '../../vocabulary'
import type { FinanceWidget7Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-7/types'
import type { FinanceWidget9Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-9/types'

export const financeWidget11Labels = {
  errorTitle: 'Não foi possível carregar o que está livre',
  loading: 'Carregando o que está livre',
  over: 'Passou {amount}',
  pay: 'Pagar',
  perDay: {
    one: '{amount} para hoje, o último dia.',
    other: '{amount} por dia, por {count} dias.',
  },
} satisfies TextTree

export const financeWidget12Labels = {
  empty: 'Nada neste mês ainda',
  errorTitle: 'Não foi possível carregar o mês',
  loading: 'Carregando o mês',
} satisfies TextTree

export const financeWidget13Labels = {
  errorTitle: 'Não foi possível carregar a meta',
  fits: 'Cabe nos {free} que costumam sobrar por mês.',
  loading: 'Carregando a meta',
  months: 'Meses até lá',
  over: 'Passa em {amount} do que costuma sobrar por mês, {free}.',
  perMonth: 'por mês, para {month}',
  save: 'Guardar assim',
  saved: '{saved} guardados de {target}',
} satisfies TextTree

export const financeWidget14Labels = {
  empty: 'Ninguém divide gastos ainda',
  errorTitle: 'Não foi possível carregar o acerto',
  even: 'Ninguém deve nada',
  loading: 'Carregando o acerto',
  paid: 'Pagou {paid} de {share}',
  settle: 'Marcar como acertado',
  transfer: '{from} passa para {to}',
} satisfies TextTree

export const financeWidget16Labels = {
  category: vocabulary.property.category,
  empty: 'Tudo organizado',
  errorTitle: 'Não foi possível carregar os gastos',
  loading: 'Carregando os gastos',
  mine: 'É meu',
  next: {
    one: 'Mais {count} depois deste',
    other: 'Mais {count} depois deste',
  },
  shared: 'É da casa',
} satisfies TextTree

export const financeWidget15Labels = {
  approve: 'Liberar',
  asked: '{name} pediu {amount}',
  decline: 'Agora não',
  empty: 'Ninguém tem mesada ainda',
  errorTitle: 'Não foi possível carregar as mesadas',
  loading: 'Carregando as mesadas',
  of: 'de {total}',
} satisfies TextTree

export const financeWidget17Labels = {
  against: 'Contra',
  buy: 'Comprar agora',
  covered: 'O dinheiro livre paga e ainda sobram {amount}',
  delay: {
    one: '{count} mês',
    other: '{count} meses',
  },
  delays: 'atrasa {goal}',
  drop: 'Desistir',
  errorTitle: 'Não foi possível carregar a decisão',
  for: 'A favor',
  free: 'Livre neste mês',
  loading: 'Carregando a decisão',
  monthly: 'guardando {amount} por mês',
  months: {
    one: '{count} mês',
    other: '{count} meses',
  },
  notVoted: 'Ainda não votou',
  short: '{amount} acima do dinheiro livre',
  toGoal: 'Transformar em meta',
  votes: 'Votos da casa',
  wait: 'Esperar',
  yourVote: 'Seu voto',
} satisfies TextTree

export const financeWidget18Labels = {
  days: 'Dias do mês',
  empty: 'Nenhuma movimentação neste mês',
  errorTitle: 'Não foi possível carregar os dias',
  loading: 'Carregando os dias',
  net: 'Resultado',
  nextMonth: 'Próximo mês',
  previousMonth: 'Mês anterior',
} satisfies TextTree

export const financeWidget19Labels = {
  categories: 'Categorias',
  empty: 'Nenhuma conta neste mês',
  errorTitle: 'Não foi possível carregar as contas',
  loading: 'Carregando as contas',
  nextMonth: 'Próximo mês',
  previousMonth: 'Mês anterior',
  total: 'Total',
  transactions: 'Transações',
} satisfies TextTree

export const financeWidget1Labels: FinanceWidget1Labels = {
  empty: 'Sem categorias',
  left: 'Restam {amount} de {limit}',
  over: 'Passou {amount} de {limit}',
  totalLeft: 'restam de {limit}',
  totalOver: 'acima de {limit}',
  errorTitle: 'Não foi possível carregar o orçamento',
  loading: 'Carregando o orçamento',
}

export const financeWidget10Labels: FinanceWidget10Labels = {
  errorTitle: 'Não foi possível carregar os ativos',
  loading: 'Carregando ativos',
}

export const financeWidget2Labels: FinanceWidget2Labels = {
  empty: 'Sem movimentos',
  expenses: 'Saídas',
  income: 'Entradas',
  net: 'de saldo no período',
  errorTitle: 'Não foi possível carregar o fluxo de caixa',
  loading: 'Carregando o fluxo de caixa',
  chart: 'Gráfico',
}

export const financeWidget3Labels: FinanceWidget3Labels = {
  count: (count) => (count === 1 ? '1 fatura' : `${count} faturas`),
  empty: 'Sem faturas',
  total: 'Total em aberto',
  errorTitle: 'Não foi possível carregar as faturas',
  loading: 'Carregando as faturas',
}

export const financeWidget4Labels: FinanceWidget4Labels = {
  empty: 'Sem segmentos',
  errorTitle: 'Não foi possível carregar a participação de mercado',
  loading: 'Carregando a participação de mercado',
}

export const financeWidget5Labels: FinanceWidget5Labels = {
  high: 'Risco alto',
  low: 'Risco baixo',
  errorTitle: 'Não foi possível carregar a pontuação',
  loading: 'Carregando a pontuação',
}

export const financeWidget6Labels: FinanceWidget6Labels = {
  empty: 'Sem transações',
  errorTitle: 'Não foi possível carregar as transações',
  loading: 'Carregando as transações',
}

export const financeWidget7Labels: FinanceWidget7Labels = {
  errorTitle: 'Não foi possível carregar os ativos',
  loading: 'Carregando ativos',
  columnChange: 'Variação',
  columnName: 'Ativo',
  columnPrice: 'Preço',
  columnStatus: vocabulary.property.status,
  emptyDescription: 'Nenhum ativo para mostrar agora.',
  emptyTitle: 'Sem ativos',
  activeFilters: (count) => `Filtrar (${count})`,
  clearFilters: 'Limpar filtros',
  filter: 'Filtrar',
  noResultDescription: 'Tente outro status.',
  noResultTitle: 'Nenhum ativo encontrado',
  statuses: {
    delayed: 'Atrasado',
    halted: 'Suspenso',
    live: 'Ao vivo',
  },
  title: 'Maiores variações',
}

export const financeWidget9Labels: FinanceWidget9Labels = {
  errorTitle: 'Não foi possível carregar o saldo',
  loading: 'Carregando o saldo',
}
