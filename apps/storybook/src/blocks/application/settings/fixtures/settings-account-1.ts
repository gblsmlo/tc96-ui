import type {
  SettingsAccount1Field,
  SettingsAccount1Props,
} from '@tc96/ui/blocks/application/settings/account/settings-account-1'

export const settingsAccount1Fields: SettingsAccount1Field[] = [
  {
    description: 'Aparece nas menções e nas listas da equipe',
    id: 'display-name',
    label: 'Nome de exibição',
    value: 'Ana Ribeiro',
  },
  {
    id: 'job-title',
    label: 'Cargo',
    value: 'Gerente de vendas',
  },
]

export const settingsAccount1Profile: Pick<
  SettingsAccount1Props,
  'avatarInitials' | 'fields'
> = {
  avatarInitials: 'AR',
  fields: settingsAccount1Fields,
}
