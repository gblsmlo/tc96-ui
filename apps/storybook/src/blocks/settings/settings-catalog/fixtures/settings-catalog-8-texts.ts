import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type {
  SettingsCatalog8AccountType,
  SettingsCatalog8Labels,
} from '@tc96/blocks/settings/settings-catalog/settings-catalog-8/types'

const accountTypeLabels: Record<SettingsCatalog8AccountType, string> = {
  bank: 'Banco',
  cash: 'Dinheiro',
}

const labels: SettingsCatalog8Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as contas',
  loading: 'Carregando contas',
  accountType: (type) => accountTypeLabels[type],
  actions: (name) => `Ações de ${name}`,
  archive: 'Arquivar',
  archived: 'Arquivadas',
  default: 'Padrão',
  description:
    'Bancos e caixas onde os lançamentos são liquidados. Novos lançamentos começam na conta padrão.',
  edit: 'Editar',
  emptyDescription: 'Crie uma conta para começar a registrar lançamentos.',
  emptyTitle: 'Nenhuma conta ainda',
  makeDefault: 'Tornar padrão',
  newAccount: 'Nova conta',
  opening: (type, balance, date) => `${type} · Abre com ${balance} em ${date}`,
  restore: 'Restaurar',
  title: 'Contas',
}

export const settingsCatalog8PtBr = { labels }
