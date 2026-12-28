import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent5Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-5/types'

const labels: SettingsAgent5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os argumentos',
  loading: 'Carregando argumentos',
  actions: (argument) => `Ações de ${argument}`,
  add: 'Adicionar argumento',
  commandLine: 'Comando resultante',
  copyCommandLine: 'Copiar comando',
  description: 'Passados ao runtime, nesta ordem, ao iniciar o agente.',
  edit: 'Editar',
  emptyDescription: 'O runtime inicia o agente com os próprios padrões.',
  emptyTitle: 'Nenhum argumento personalizado',
  moveDown: 'Mover para baixo',
  moveUp: 'Mover para cima',
  remove: 'Remover',
  title: 'Argumentos personalizados',
}

export const settingsAgent5PtBr = { labels }
