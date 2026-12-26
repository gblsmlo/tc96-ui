import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsRolePermission1Labels } from '@tc96/blocks/settings/settings-role-permission/settings-role-permission-1/types'

const labels: SettingsRolePermission1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as permissões',
  loading: 'Carregando permissões',
  description: 'Escolha o que cada função pode fazer no workspace.',
  emptyDescription: 'Esta função ainda não tem capacidades configuráveis.',
  emptyTitle: 'Nenhuma capacidade',
  role: 'Função',
  title: 'Permissões',
}

export const settingsRolePermission1PtBr = { labels }
