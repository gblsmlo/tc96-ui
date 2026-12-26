import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAccount1Labels } from '@tc96/blocks/settings/settings-account/settings-account-1/types'

const labels: SettingsAccount1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o perfil',
  loading: 'Carregando perfil',
  avatarDescription: 'PNG ou JPG, com pelo menos 256 × 256 px',
  avatarTitle: 'Avatar',
  profileDescription:
    'Como você aparece para sua equipe em todos os espaços de trabalho.',
  profileTitle: 'Perfil',
  uploadAvatar: 'Enviar avatar',
}

export const settingsAccount1PtBr = { labels }
