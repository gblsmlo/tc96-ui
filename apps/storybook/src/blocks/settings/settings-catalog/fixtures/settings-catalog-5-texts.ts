import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsCatalog5Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-5/types'

const labels: SettingsCatalog5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os status',
  loading: 'Carregando status',
  actions: (name) => `Ações de ${name}`,
  delete: 'Excluir',
  description:
    'Os status definem o fluxo que os projetos percorrem do início à conclusão',
  edit: 'Editar',
  newStatus: 'Novo status',
  projects: (count) => `${count} ${count === 1 ? 'projeto' : 'projetos'}`,
  title: 'Status de projetos',
}

export const settingsCatalog5PtBr = { labels }
