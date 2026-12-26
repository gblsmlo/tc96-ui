import { propertyLabels } from '../../../../config/vocabulary.ts'
import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsCatalog1Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-1/types'

const plural = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`

const labels: SettingsCatalog1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as tags',
  loading: 'Carregando tags',
  actions: (name) => `Ações de ${name}`,
  addSubtag: 'Adicionar subtag',
  delete: 'Excluir',
  description: 'Organize leads e tarefas com tags e subtags.',
  edit: 'Editar',
  emptyDescription: 'Crie uma tag para organizar leads e tarefas.',
  emptyTitle: 'Nenhuma tag ainda',
  newTag: 'Nova tag',
  title: propertyLabels.tags,
  usage: (leads, tasks) =>
    `${plural(leads, 'lead', 'leads')} · ${plural(tasks, 'tarefa', 'tarefas')}`,
}

export const settingsCatalog1PtBr = { labels }
