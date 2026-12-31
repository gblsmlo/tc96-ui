import type { TextTree } from '@tc96/core/texts'

export const dashboard1Texts = {
  title: 'Painel',
  navigation: {
    appointments: 'Agenda',
    cases: 'Processos',
    clients: 'Clientes',
    deadlines: 'Prazos',
    publications: 'Publicações',
  },
  deadlines: {
    errorTitle: 'Não foi possível carregar os prazos',
    loading: 'Carregando os prazos',
    queue: 'Fila de prazos',
    queues: {
      mine: 'Meus',
      next: 'Próximos',
      overdue: 'Atrasados',
    },
    title: 'Prazos',
  },
  appointments: {
    errorTitle: 'Não foi possível carregar os compromissos',
    loading: 'Carregando os compromissos',
    openAll: 'Abrir agenda',
    title: 'Próximos compromissos',
  },
  updates: {
    court: 'Tribunal',
    empty: 'Nenhum andamento',
    errorTitle: 'Não foi possível carregar os andamentos',
    filter: 'Filtrar andamentos',
    loading: 'Carregando os andamentos',
    title: 'Últimos andamentos',
  },
} satisfies TextTree

export const dashboard2Texts = {
  title: 'Painel',
  navigation: {
    cashFlow: 'Fluxo de caixa',
    charges: 'Cobrança',
    contracts: 'Contratos',
    entries: 'Lançamentos',
    statement: 'Extrato bancário',
  },
  charges: {
    caption: 'Vencidos primeiro',
    charge: 'Cobrar',
    chargeFrom: 'Cobrar {client}',
    installment: '{number}\u00a0de\u00a0{count}',
    openAll: 'Ver todas',
  },
  payables: {
    caption: 'Próximos vencimentos',
    openAll: 'Ver todas',
  },
  clientMoney: {
    caption: '{amount} do saldo são de clientes',
    openAll: 'Ver todos',
  },
  tabs: {
    charges: 'A cobrar',
    clientMoney: 'A repassar',
    payables: 'A pagar',
    title: 'Contas a cobrar, a pagar e a repassar',
  },
  cashFlow: {
    chart: 'Entradas e saídas por mês, com os próximos meses previstos',
    errorTitle: 'Não foi possível carregar o fluxo de caixa',
    expenses: 'Saídas',
    forecast: 'Previsto',
    income: 'Entradas',
    loading: 'Carregando o fluxo de caixa',
    openAll: 'Ver completo',
    title: 'Fluxo de caixa',
  },
} satisfies TextTree

export const dashboard3Texts = {
  title: 'Visão geral',
  navigation: {
    accounts: 'Contas',
    budget: 'Orçamento',
    cards: 'Cartões',
    goals: 'Metas',
    transactions: 'Transações',
  },
  calendar: {
    actions: {
      bills: 'Ver contas',
      transactions: 'Ver transações',
    },
    category: 'Categoria',
    filter: 'Filtrar calendário',
    kinds: {
      bills: 'Contas',
      transactions: 'Transações',
    },
    show: 'Mostrar',
    title: 'Contas e gastos',
  },
  budget: {
    caption: 'Por categoria',
    openAll: 'Ver tudo',
  },
  payables: {
    caption: 'Próximos vencimentos',
    due: 'Vence {date}',
    openAll: 'Ver todas',
  },
  tabs: {
    budget: 'Orçamento',
    payables: 'A pagar',
    title: 'Contas, orçamento e transações',
    transactions: 'Transações',
  },
  transactions: {
    caption: 'Mais recentes',
    category: 'Categoria',
    filter: 'Filtrar transações',
    openAll: 'Ver todas',
  },
} satisfies TextTree
