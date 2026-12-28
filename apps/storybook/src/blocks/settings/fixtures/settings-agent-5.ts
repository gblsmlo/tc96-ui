import type { SettingsAgent5Props } from '@tc96/blocks/settings/settings-agent/settings-agent-5'

export const settingsAgent5Arguments: Pick<
  SettingsAgent5Props,
  'args' | 'commandLine'
> = {
  args: [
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
  ],
  commandLine:
    'claude --max-turns 40 --permission-mode acceptEdits --add-dir ./playbooks --verbose',
}
