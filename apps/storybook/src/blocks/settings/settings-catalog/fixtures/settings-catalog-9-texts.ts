import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type {
  SettingsCatalog9Direction,
  SettingsCatalog9Labels,
} from '@tc96/blocks/settings/settings-catalog/settings-catalog-9/types'

const directionLabels: Record<SettingsCatalog9Direction, string> = {
  expense: 'Despesa',
  income: 'Receita',
}

const labels: SettingsCatalog9Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as categorias',
  loading: 'Carregando categorias',
  actions: (name) => `Ações de ${name}`,
  addSubcategory: 'Adicionar subcategoria',
  archive: 'Arquivar',
  archived: 'Arquivadas',
  description:
    'Como os lançamentos são classificados: honorários, custas, despesas.',
  direction: (direction) => directionLabels[direction],
  edit: 'Editar',
  emptyDescription: 'Crie uma categoria para classificar receitas e despesas.',
  emptyTitle: 'Nenhuma categoria ainda',
  entries: (count) => `${count} ${count === 1 ? 'lançamento' : 'lançamentos'}`,
  newCategory: 'Nova categoria',
  restore: 'Restaurar',
  subcategoryOf: (parent) => `Subcategoria de ${parent}`,
  title: 'Categorias',
}

export const settingsCatalog9PtBr = { labels }
