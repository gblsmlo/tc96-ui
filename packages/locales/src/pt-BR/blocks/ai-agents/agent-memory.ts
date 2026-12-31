export const agentMemory1Labels = {
  add: 'Adicionar memória',
  clearAll: 'Limpar tudo',
  edit: 'Editar',
  emptyDescription: 'O que o agente guarda das conversas aparece aqui.',
  emptyTitle: 'Nenhuma memória ainda',
  enable: 'Usar e salvar memórias',
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar as memórias',
  forget: 'Esquecer',
  listMenu: 'Ações de todas as memórias',
  loading: 'Carregando memórias',
  menu: (text: string) => `Ações da memória: ${text}`,
  off: 'Com a memória desligada, o agente não usa estas memórias nem salva novas.',
  retry: 'Tentar novamente',
  title: 'Memórias salvas',
}

export const agentMemory2Labels = {
  add: 'Adicionar bloco',
  delete: 'Excluir',
  emptyDescription: 'Adicione os textos que o agente leva para toda conversa.',
  emptyTitle: 'Nenhum bloco de memória ainda',
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar os blocos de memória',
  loading: 'Carregando blocos de memória',
  menu: (block: string) => `Ações de ${block}`,
  retry: 'Tentar novamente',
  title: 'Blocos de memória',
  updated: (by: string, day: string) => `Editado por ${by} em ${day}`,
  usage: (used: string, limit: string) => `${used} de ${limit} caracteres`,
  usageOf: (block: string) => `Limite usado por ${block}`,
}

export const agentMemory3Labels = {
  emptyDescription: 'As formas de lembrar deste agente aparecem aqui.',
  emptyTitle: 'Nenhuma estratégia de memória',
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar a estratégia de memória',
  loading: 'Carregando a estratégia de memória',
  retry: 'Tentar novamente',
  settings: 'Ajustes',
  title: 'Como o agente lembra',
}
