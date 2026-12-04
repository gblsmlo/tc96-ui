import type {
  SettingsAccount2Plan,
  SettingsAccount2Usage,
} from '@tc96/ui/blocks/application/settings/account/settings-account-2'

export const settingsAccount2Plan: SettingsAccount2Plan = {
  name: 'Profissional',
  price: 189.9,
  renewsOn: '15 dez 2026',
}

export const settingsAccount2Usage: SettingsAccount2Usage[] = [
  { id: 'users', label: 'Usuários', limit: 10, unit: 'usuários', used: 7 },
  { id: 'leads', label: 'Leads', limit: 5000, used: 3480 },
  { id: 'storage', label: 'Armazenamento', limit: 50, unit: 'GB', used: 18 },
]
