import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount1Labels } from './types'

export const defaultSettingsAccount1Labels: SettingsAccount1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Não foi possível carregar o perfil',
  loading: 'Carregando perfil',
  avatarDescription: 'PNG ou JPG, com pelo menos 256 × 256 px',
  avatarTitle: 'Avatar',
  profileDescription:
    'Como você aparece para sua equipe em todos os espaços de trabalho.',
  profileTitle: 'Perfil',
  uploadAvatar: 'Enviar avatar',
}
