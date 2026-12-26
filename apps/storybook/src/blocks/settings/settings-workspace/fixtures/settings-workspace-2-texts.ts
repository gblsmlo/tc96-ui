import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsWorkspace2Labels } from '@tc96/blocks/settings/settings-workspace/settings-workspace-2/types'

const labels: SettingsWorkspace2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os membros',
  loading: 'Carregando membros',
  actions: (name) => `Ações de ${name}`,
  invitationMeta: (role, sent) => `${role} · Enviado ${sent}`,
  invitationsTitle: 'Convites pendentes',
  invite: 'Convidar membros',
  memberRole: (name) => `Papel de ${name}`,
  owner: 'Proprietário',
  pending: 'Pendente',
  removeMember: 'Remover do workspace',
  resendInvitation: 'Reenviar convite',
  revokeInvitation: 'Revogar convite',
  seats: (used, limit, plan) =>
    `${used} de ${limit} vagas usadas no plano ${plan}.`,
  title: 'Membros',
}

export const settingsWorkspace2PtBr = { labels }
