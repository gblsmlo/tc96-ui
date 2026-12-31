import { vocabulary } from '../../vocabulary'
import { settingsLoadLabels } from './shared/settings'
import type { SettingsCatalog1Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-1/types'
import type { SettingsCatalog10Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-10/types'
import type { SettingsCatalog2Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-2/types'
import type { SettingsCatalog3Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-3/types'
import type { SettingsCatalog4Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-4/types'
import type { SettingsCatalog5Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-5/types'
import type {
  SettingsCatalog6ActionType,
  SettingsCatalog6Labels,
} from '@tc96/blocks/settings/settings-catalog/settings-catalog-6/types'
import type { SettingsCatalog7Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-7/types'
import type {
  SettingsCatalog8AccountType,
  SettingsCatalog8Labels,
} from '@tc96/blocks/settings/settings-catalog/settings-catalog-8/types'
import type {
  SettingsCatalog9Direction,
  SettingsCatalog9Labels,
} from '@tc96/blocks/settings/settings-catalog/settings-catalog-9/types'

const plural = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`

export const settingsCatalog1Labels: SettingsCatalog1Labels = {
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
  title: vocabulary.property.tags,
  usage: (leads, tasks) =>
    `${plural(leads, 'lead', 'leads')} · ${plural(tasks, 'tarefa', 'tarefas')}`,
}

export const settingsCatalog10Labels: SettingsCatalog10Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os centros de custo',
  loading: 'Carregando centros de custo',
  actions: (name) => `Ações de ${name}`,
  archive: 'Arquivar',
  archived: 'Arquivados',
  description:
    'Onde um custo é lançado: uma área de atuação, um escritório, um projeto.',
  edit: 'Editar',
  emptyDescription: 'Crie um centro de custo para ver onde o dinheiro é gasto.',
  emptyTitle: 'Nenhum centro de custo ainda',
  entries: (count) => `${count} ${count === 1 ? 'lançamento' : 'lançamentos'}`,
  newCostCenter: 'Novo centro de custo',
  restore: 'Restaurar',
  title: 'Centros de custo',
}

export const settingsCatalog2Labels: SettingsCatalog2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os SLAs',
  loading: 'Carregando SLAs',
  description:
    'Aplique prazos às issues que correspondem às regras de automação',
  enable: 'Ativar SLAs',
  title: 'SLAs',
}

export const settingsCatalog3Labels: SettingsCatalog3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as regras',
  loading: 'Carregando regras',
  actions: (field, operator, value) => `Ações de ${field} ${operator} ${value}`,
  addRule: 'Adicionar regra',
  condition: 'Condição',
  delete: 'Excluir',
  description:
    'Use regras de automação para adicionar ou remover SLAs automaticamente com base em filtros.',
  edit: 'Editar',
  emptyDescription:
    'Adicione uma regra para aplicar ou remover SLAs automaticamente.',
  emptyTitle: 'Nenhuma regra ainda',
  thenLabel: 'Então',
  title: 'Regras de automação',
  whenLabel: 'Quando',
}

export const settingsCatalog4Labels: SettingsCatalog4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as etapas',
  loading: 'Carregando etapas',
  actions: (name) => `Ações de ${name}`,
  cancel: 'Cancelar',
  createStage: 'Criar etapa',
  delete: 'Excluir',
  description: 'Etapas são os passos que um lead percorre, agrupadas por fase',
  dialogAncestor: 'Etapas do funil',
  dialogTitle: 'Nova etapa',
  edit: 'Editar',
  moveDown: 'Mover para baixo',
  moveUp: 'Mover para cima',
  newStage: 'Nova etapa',
  phase: 'Fase',
  stageDescription: (leads, phaseLabel, closed) => {
    const count =
      leads === 0 ? undefined : `${leads} ${leads === 1 ? 'lead' : 'leads'}`
    if (!closed) return count
    const closes = `Fecha como ${phaseLabel.toLowerCase()}`
    return count ? `${count} · ${closes}` : closes
  },
  stageName: 'Nome da etapa',
  title: 'Etapas do funil',
}

export const settingsCatalog5Labels: SettingsCatalog5Labels = {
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

const actionTypeLabels: Record<SettingsCatalog6ActionType, string> = {
  call: 'Ligação',
  email: 'E-mail',
  'follow-up': 'Acompanhamento',
  meeting: 'Reunião',
  proposal: 'Proposta',
}

export const settingsCatalog6Labels: SettingsCatalog6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as próximas ações',
  loading: 'Carregando próximas ações',
  actionType: (type) => actionTypeLabels[type],
  actions: (title) => `Ações de ${title}`,
  blockStageChanges: 'Bloquear mudança de etapa',
  blockStageChangesDescription:
    'Leads só avançam para a próxima etapa quando todas as ações obrigatórias estiverem concluídas. Desativado, apenas avisa.',
  delete: 'Excluir',
  description:
    'Ações que um lead precisa cumprir antes de sair de cada etapa aberta.',
  edit: 'Editar',
  emptyDescription: 'Adicione ações às etapas pelas quais os leads passam.',
  emptyStage: 'Leads avançam sem ações obrigatórias',
  emptyTitle: 'Nenhuma próxima ação ainda',
  gatesTitle: 'Bloqueio de etapas',
  leaving: (stage) => `Saindo de ${stage}`,
  newAction: 'Nova ação',
  required: (title) => `Obrigatória: ${title}`,
  title: 'Próximas ações',
}

export const settingsCatalog7Labels: SettingsCatalog7Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os motivos',
  loading: 'Carregando motivos',
  actions: (name) => `Ações de ${name}`,
  allowCustomReason: 'Permitir motivo personalizado',
  allowCustomReasonDescription:
    'Vendedores podem escrever o próprio motivo quando nenhuma opção serve',
  archive: 'Arquivar',
  archived: 'Arquivados',
  delete: 'Excluir',
  description:
    'Os motivos que o vendedor pode escolher quando um lead é perdido.',
  edit: 'Editar',
  emptyDescription:
    'Crie um motivo para que os vendedores digam por que um lead foi perdido.',
  emptyTitle: 'Nenhum motivo de perda ainda',
  leadsLost: (leads) =>
    `${leads} ${leads === 1 ? 'lead perdido' : 'leads perdidos'}`,
  lostLeadsDescription:
    'Escolha o que os vendedores devem informar ao marcar um lead como perdido.',
  lostLeadsTitle: 'Leads perdidos',
  newReason: 'Novo motivo',
  requireReason: 'Exigir motivo de perda',
  requireReasonDescription:
    'O vendedor escolhe um motivo antes de marcar um lead como perdido',
  restore: 'Restaurar',
  title: 'Motivos de perda',
}

const accountTypeLabels: Record<SettingsCatalog8AccountType, string> = {
  bank: 'Banco',
  cash: 'Dinheiro',
}

export const settingsCatalog8Labels: SettingsCatalog8Labels = {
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

const directionLabels: Record<SettingsCatalog9Direction, string> = {
  expense: 'Despesa',
  income: 'Receita',
}

export const settingsCatalog9Labels: SettingsCatalog9Labels = {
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
