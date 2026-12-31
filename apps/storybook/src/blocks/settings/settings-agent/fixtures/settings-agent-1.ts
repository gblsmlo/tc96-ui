export const agentIdentity = {
  description:
    'Lê cada chamado novo, define a prioridade, procura casos parecidos e encaminha para a equipe certa.',
  initials: 'ST',
  name: 'Support Triage',
}

export const conversationStarters = [
  {
    id: 'urgentes',
    text: 'Quais chamados urgentes ainda estão sem resposta?',
  },
  { id: 'resumo', text: 'Resuma os chamados abertos desde ontem' },
  { id: 'parecidos', text: 'Encontre casos parecidos com este chamado' },
  { id: 'resposta', text: 'Escreva uma resposta para o cliente' },
]
