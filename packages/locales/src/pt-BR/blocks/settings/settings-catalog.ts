import { vocabulary } from '../../vocabulary'
import { settingsLoadLabels } from './shared/settings'

const plural = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`

export const settingsCatalog1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as tags',
  loading: 'Carregando tags',
  actions: (name: string) => `Ações de ${name}`,
  addSubtag: 'Adicionar subtag',
  delete: 'Excluir',
  description: 'Organize leads e tarefas com tags e subtags.',
  edit: 'Editar',
  emptyDescription: 'Crie uma tag para organizar leads e tarefas.',
  emptyTitle: 'Nenhuma tag ainda',
  newTag: 'Nova tag',
  title: vocabulary.property.tags,
  usage: (leads: number, tasks: number) =>
    `${plural(leads, 'lead', 'leads')} · ${plural(tasks, 'tarefa', 'tarefas')}`,
}

export const settingsCatalog10Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os centros de custo',
  loading: 'Carregando centros de custo',
  actions: (name: string) => `Ações de ${name}`,
  archive: 'Arquivar',
  archived: 'Arquivados',
  description:
    'Onde um custo é lançado: uma área de atuação, um escritório, um projeto.',
  edit: 'Editar',
  emptyDescription: 'Crie um centro de custo para ver onde o dinheiro é gasto.',
  emptyTitle: 'Nenhum centro de custo ainda',
  entries: (count: number) =>
    `${count} ${count === 1 ? 'lançamento' : 'lançamentos'}`,
  newCostCenter: 'Novo centro de custo',
  restore: 'Restaurar',
  title: 'Centros de custo',
}

export const settingsCatalog2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os SLAs',
  loading: 'Carregando SLAs',
  description:
    'Aplique prazos às issues que correspondem às regras de automação',
  enable: 'Ativar SLAs',
  title: 'SLAs',
}

export const settingsCatalog3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as regras',
  loading: 'Carregando regras',
  actions: (field: string, operator: string, value: string) =>
    `Ações de ${field} ${operator} ${value}`,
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

export const settingsCatalog4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as etapas',
  loading: 'Carregando etapas',
  actions: (name: string) => `Ações de ${name}`,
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
  stageDescription: (leads: number, phaseLabel: string, closed: boolean) => {
    const count =
      leads === 0 ? undefined : `${leads} ${leads === 1 ? 'lead' : 'leads'}`
    if (!closed) return count
    const closes = `Fecha como ${phaseLabel.toLowerCase()}`
    return count ? `${count} · ${closes}` : closes
  },
  stageName: 'Nome da etapa',
  title: 'Etapas do funil',
}

export const settingsCatalog5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os status',
  loading: 'Carregando status',
  actions: (name: string) => `Ações de ${name}`,
  delete: 'Excluir',
  description:
    'Os status definem o fluxo que os projetos percorrem do início à conclusão',
  edit: 'Editar',
  newStatus: 'Novo status',
  projects: (count: number) =>
    `${count} ${count === 1 ? 'projeto' : 'projetos'}`,
  title: 'Status de projetos',
}

const actionTypeLabels = {
  call: 'Ligação',
  email: 'E-mail',
  'follow-up': 'Acompanhamento',
  meeting: 'Reunião',
  proposal: 'Proposta',
}

export const settingsCatalog6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as próximas ações',
  loading: 'Carregando próximas ações',
  actionType: (type: 'call' | 'email' | 'meeting' | 'proposal' | 'follow-up') =>
    actionTypeLabels[type],
  actions: (title: string) => `Ações de ${title}`,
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
  leaving: (stage: string) => `Saindo de ${stage}`,
  newAction: 'Nova ação',
  required: (title: string) => `Obrigatória: ${title}`,
  title: 'Próximas ações',
}

export const settingsCatalog7Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os motivos',
  loading: 'Carregando motivos',
  actions: (name: string) => `Ações de ${name}`,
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
  leadsLost: (leads: number) =>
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

const accountTypeLabels = {
  bank: 'Banco',
  cash: 'Dinheiro',
}

export const settingsCatalog8Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as contas',
  loading: 'Carregando contas',
  accountType: (type: 'bank' | 'cash') => accountTypeLabels[type],
  actions: (name: string) => `Ações de ${name}`,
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
  opening: (type: string, balance: string, date: string) =>
    `${type} · Abre com ${balance} em ${date}`,
  restore: 'Restaurar',
  title: 'Contas',
}

const directionLabels = {
  expense: 'Despesa',
  income: 'Receita',
}

export const settingsCatalog9Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as categorias',
  loading: 'Carregando categorias',
  actions: (name: string) => `Ações de ${name}`,
  addSubcategory: 'Adicionar subcategoria',
  archive: 'Arquivar',
  archived: 'Arquivadas',
  description:
    'Como os lançamentos são classificados: honorários, custas, despesas.',
  direction: (direction: 'income' | 'expense') => directionLabels[direction],
  edit: 'Editar',
  emptyDescription: 'Crie uma categoria para classificar receitas e despesas.',
  emptyTitle: 'Nenhuma categoria ainda',
  entries: (count: number) =>
    `${count} ${count === 1 ? 'lançamento' : 'lançamentos'}`,
  newCategory: 'Nova categoria',
  restore: 'Restaurar',
  subcategoryOf: (parent: string) => `Subcategoria de ${parent}`,
  title: 'Categorias',
}
