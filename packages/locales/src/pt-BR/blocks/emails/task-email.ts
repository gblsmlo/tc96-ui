export const taskEmail1Labels = {
  all: 'Ver minhas tarefas',
  description: (days: number) => `Vencem nos próximos ${days} dias.`,
  settings: 'Escolher o que recebo por e-mail',
  title: 'Tarefas perto do prazo',
}

export const taskEmail2Labels = {
  all: 'Ver atrasados',
  daysLate: (days: number) => (days === 1 ? 'há 1 dia' : `há ${days} dias`),
  description: 'Conclua ou combine uma nova data com a equipe.',
  settings: 'Escolher o que recebo por e-mail',
  title: 'Tarefas e prazos atrasados',
}
