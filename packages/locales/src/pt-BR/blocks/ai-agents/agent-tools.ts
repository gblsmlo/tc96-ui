export const agentTools1Labels = {
  emptyDescription:
    'Conecte um aplicativo ou um servidor para dar ferramentas ao agente.',
  emptyTitle: 'Nenhuma ferramenta ainda',
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar as ferramentas',
  loading: 'Carregando ferramentas',
  mixed: 'Variadas',
  retry: 'Tentar novamente',
  sourcePermission: (source: string) =>
    `Permissão de todas as ferramentas de ${source}`,
  title: 'Permissões das ferramentas',
}

export const agentTools2Labels = {
  choose: 'Ver todas',
  closeList: 'Fechar a lista de ferramentas',
  emptyDescription:
    'Conecte um aplicativo ou um servidor para dar ferramentas ao agente.',
  emptyTitle: 'Nenhuma ferramenta ainda',
  enable: (tool: string) => `Permitir que o agente use ${tool}`,
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar as ferramentas',
  hints: 'Comportamento',
  loading: 'Carregando ferramentas',
  noParameters: 'Esta ferramenta não recebe parâmetros.',
  noSelectionDescription:
    'A descrição e os parâmetros aparecem aqui, como o modelo os lê.',
  noSelectionTitle: 'Escolha uma ferramenta',
  optional: 'Não',
  parameterDescription: 'Descrição',
  parameterName: 'Nome',
  parameterRequired: 'Obrigatório',
  parameters: 'Parâmetros',
  parameterType: 'Tipo',
  required: 'Sim',
  retry: 'Tentar novamente',
  title: 'Ferramentas do agente',
}
