import type { SettingsWorkspace2 } from '@tc96/blocks/application/settings/workspace/settings-workspace-2'
import type { ComponentProps } from 'react'
import { settingsWorkspace2PtBr } from '../../texts/settings-workspace-2.ts'

export const membersLabels: ComponentProps<
  typeof SettingsWorkspace2
>['labels'] = {
  ...settingsWorkspace2PtBr.labels,
  invitationsTitle: 'Convites',
  invite: 'Convidar pessoa',
  owner: 'Responsável',
  removeMember: 'Remover da família',
  resendInvitation: 'Reenviar convite',
  revokeInvitation: 'Cancelar convite',
  title: 'Pessoas da família',
}
