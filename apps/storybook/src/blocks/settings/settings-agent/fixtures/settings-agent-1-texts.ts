import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent1Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-1/types'

const labels: SettingsAgent1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o agente',
  loading: 'Carregando agente',
  addStarter: 'Adicionar sugestão',
  avatarDescription: 'PNG ou JPG, com pelo menos 256 × 256 px',
  avatarTitle: 'Avatar',
  description: 'Como o agente aparece para as pessoas que o usam.',
  descriptionDescription: 'O que o agente faz, exibido abaixo do nome',
  descriptionTitle: 'Descrição',
  editStarter: 'Editar',
  moveStarterDown: 'Mover para baixo',
  moveStarterUp: 'Mover para cima',
  nameDescription: 'Aparece nas conversas e nas listas',
  nameTitle: 'Nome',
  removeStarter: 'Remover',
  starterActions: (text) => `Ações de ${text}`,
  startersDescription: 'Frases que o agente oferece para começar a conversa.',
  startersEmptyDescription: 'Adicione uma frase para começar a conversa.',
  startersEmptyTitle: 'Nenhuma sugestão de conversa',
  startersTitle: 'Sugestões de conversa',
  title: 'Identidade',
  uploadAvatar: 'Enviar avatar',
}

export const settingsAgent1PtBr = { labels }
