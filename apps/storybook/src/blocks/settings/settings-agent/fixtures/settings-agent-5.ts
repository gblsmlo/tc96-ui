export const agentArguments = [
  {
    description: 'Encerra a tarefa depois de 40 turnos',
    id: 'max-turns',
    text: '--max-turns 40',
  },
  {
    description: 'Aceita edições de arquivo sem perguntar',
    id: 'permission-mode',
    text: '--permission-mode acceptEdits',
  },
  {
    description: 'Dá acesso à pasta com os roteiros de atendimento',
    id: 'add-dir',
    text: '--add-dir ./playbooks',
  },
  {
    description: 'Registra cada passo no log da execução',
    id: 'verbose',
    text: '--verbose',
  },
]

export const commandWords = [
  'claude',
  '--max-turns',
  '40',
  '--permission-mode',
  'acceptEdits',
  '--add-dir',
  './playbooks',
  '--verbose',
]
