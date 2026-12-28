import type { SettingsAgent1Props } from '@tc96/blocks/settings/settings-agent/settings-agent-1'

export const settingsAgent1Identity: Pick<
  SettingsAgent1Props,
  'avatarInitials' | 'description' | 'name' | 'starters'
> = {
  avatarInitials: 'ST',
  description:
    'Lê cada chamado novo, define a prioridade, procura casos parecidos e encaminha para a equipe certa.',
  name: 'Support Triage',
  starters: [
    {
      id: 'urgentes',
      text: 'Quais chamados urgentes ainda estão sem resposta?',
    },
    { id: 'resumo', text: 'Resuma os chamados abertos desde ontem' },
    { id: 'parecidos', text: 'Encontre casos parecidos com este chamado' },
    { id: 'resposta', text: 'Escreva uma resposta para o cliente' },
  ],
}
