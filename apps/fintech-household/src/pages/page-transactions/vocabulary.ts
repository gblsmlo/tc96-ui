import { jointMoney, type Situation } from '../../api/transactions.ts'

export const situationLabels: Record<Situation, string> = {
  open: 'Previsto',
  overdue: 'Vencido',
  settled: 'Efetivado',
}

export const jointMoneyOption = { id: jointMoney, label: 'Dinheiro conjunto' }

export const collectionLabels = {
  columns: {
    account: 'Conta',
    due: 'Data',
    kind: 'Tipo',
    owner: 'Quem pagou',
    situation: 'Situação',
  },
  filters: { owner: 'Quem pagou', stage: 'Situação' },
  groupings: { owner: 'Quem pagou', stage: 'Situação' },
  options: { stage: situationLabels },
  anyValue: { account: 'Todas', owner: 'Todos', type: 'Todos' },
  sorts: { due: 'Data' },
  views: { all: 'Todas', receivable: 'A receber', payable: 'A pagar' },
}

export const collectionTexts = {
  accountTypes: {
    bank: 'Conta',
    cash: 'Carteira',
    credit_card: 'Cartão de crédito',
    other: 'Outra',
  },
  create: 'Novo lançamento',
  empty:
    'Nenhuma transação neste mês. Registre em “Novo lançamento” ou escolha outro mês.',
  emptyFiltered: 'Nenhuma transação com esses filtros.',
  emptyGroup: 'Nenhuma transação neste grupo.',
  errorTitle: 'Não foi possível listar as transações',
  loading: 'Carregando transações',
  pagination: 'Paginação de transações',
  selectAll: 'Selecionar todas as transações',
  selectionActions: 'Ações das transações selecionadas',
  title: 'Transações',
  toolbar: 'Controles de transações',
  unassigned: jointMoneyOption.label,
  viewCount: {
    one: '{label}, {count} transação',
    other: '{label}, {count} transações',
  },
}

export const searchLabel = 'Buscar pela descrição'

/** A viewer is not pointed to a button they do not have. */
export const readOnlyEmpty = 'Nenhuma transação neste mês. Escolha outro mês.'
