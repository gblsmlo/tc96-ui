export const contactWidgetPtBr = {
  activitiesLabel: 'Atividade recente',
}

export const dealListPtBr = {
  ownerLabel: 'Responsável',
  emptyLabel: 'Sem negócios',
}

export const dealsWidgetPtBr = {
  ownerLabel: 'Responsável',
  emptyLabel: 'Sem negócios',
}

export const pipelineWidgetPtBr = {
  totalLabel: 'Total no funil',
}

export const activityFeedWidgetPtBr = {
  emptyLabel: 'Sem atividades',
}

export const budgetWidgetPtBr = {
  limitLabel: 'Limite',
  spentLabel: 'Gasto',
}

export const cashFlowWidgetPtBr = {
  expensesLabel: 'Saídas',
  incomeLabel: 'Entradas',
  netLabel: 'Saldo',
}

export const invoiceStatusWidgetPtBr = {
  totalLabel: 'Total em aberto',
}

export const riskScoreWidgetPtBr = {
  highLabel: 'Risco alto',
  lowLabel: 'Risco baixo',
}

export const transactionsWidgetPtBr = {
  emptyLabel: 'Sem transações',
  expand: { collapseLabel: 'Ver menos' },
}

export const achievementsWidgetPtBr = {
  countLabel: (unlocked: number, total: number) => `${unlocked} de ${total}`,
  lockedLabel: 'bloqueada',
  unlockedLabel: 'conquistada',
}

export const levelWidgetPtBr = {
  levelLabel: (value: number) => `Nível ${value}`,
  meterLabel: (next: number) => `Progresso para o nível ${next}`,
  remainingLabel: (remaining: string, next: number) =>
    `Faltam ${remaining} XP para o nível ${next}.`,
  ringLabel: 'Nível',
  totalLabel: (total: string) => `${total} XP no total`,
}

export const progressHudPtBr = {
  achievementsLabel: 'conquistas',
  levelLabel: (value: number) => `Nível ${value}`,
  meterLabel: (next: number) => `Progresso para o nível ${next}`,
  streakLabel: (days: number) => (days === 1 ? 'dia seguido' : 'dias seguidos'),
}

export const questsWidgetPtBr = {
  doneLabel: 'Concluída',
}

export const streakWidgetPtBr = {
  activeLabel: 'estudou',
  daysLabel: (value: number) => (value === 1 ? 'dia seguido' : 'dias seguidos'),
  inactiveLabel: 'sem estudo',
  listLabel: 'Dias de estudo',
  todayLabel: 'hoje',
  weekLabel: 'Últimos 7 dias',
}

export const agendaWidgetPtBr = {
  emptyLabel: 'Sem eventos',
  listLabel: 'Eventos do dia',
}

export const projectCardWidgetPtBr = {
  progressLabel: 'Progresso',
  subtasksLabel: 'Subtarefas',
}

export const upcomingEventWidgetPtBr = {
  copyLabel: 'Copiar link',
  joinLabel: 'Entrar na reunião',
}

export const worldClockWidgetPtBr = {
  label: 'Relógios',
}
