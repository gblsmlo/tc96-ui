import { settingsLoadLabels } from './shared/settings'

export const settingsRolePermission1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as permissões',
  loading: 'Carregando permissões',
  description: 'Escolha o que cada função pode fazer no workspace.',
  emptyDescription: 'Esta função ainda não tem capacidades configuráveis.',
  emptyTitle: 'Nenhuma capacidade',
  role: 'Função',
  title: 'Permissões',
}
