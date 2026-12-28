import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent2Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-2/types'

const labels: SettingsAgent2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a execução',
  loading: 'Carregando execução',
  concurrency: 'Concorrência',
  concurrencyDescription: 'Quantas tarefas o agente executa ao mesmo tempo',
  concurrencyInvalid: (max) =>
    max === undefined
      ? 'Digite um número inteiro a partir de 1'
      : `Digite um número inteiro de 1 a ${max}`,
  concurrencyUnit: 'tarefas',
  description: 'Onde o agente executa e o modelo que ele chama.',
  model: 'Modelo',
  modelDescription: 'As opções dependem do runtime',
  modelPlaceholder: 'Escolha um modelo',
  runtime: 'Runtime',
  runtimeDescription: 'A máquina ou o sandbox que executa as tarefas',
  runtimePlaceholder: 'Escolha um runtime',
  title: 'Execução',
}

export const settingsAgent2PtBr = { labels }
