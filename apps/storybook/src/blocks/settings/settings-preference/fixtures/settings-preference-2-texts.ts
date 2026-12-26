import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsPreference2Labels } from '@tc96/blocks/settings/settings-preference/settings-preference-2/types'

const labels: SettingsPreference2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as configurações',
  loading: 'Carregando configurações',
  emailNotifications: 'Notificações por e-mail',
  emailNotificationsDescription: 'Envia um resumo da atividade do dia',
  fontSize: 'Tamanho da fonte',
  fontSizeDescription: 'Ajusta o tamanho do texto em todo o app',
  language: 'Idioma',
  languageDescription: 'O idioma dos menus e das mensagens',
  title: 'Interface e tema',
}

export const settingsPreference2PtBr = { labels }
