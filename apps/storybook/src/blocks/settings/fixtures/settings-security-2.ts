import type {
  SettingsSecurity2Method,
  SettingsSecurity2Passkey,
} from '@tc96/blocks/settings/settings-security/settings-security-2'

export const settingsSecurity2Methods: SettingsSecurity2Method[] = [
  {
    configured: true,
    description: 'Adicionado em 3 fev 2026',
    id: 'app',
    kind: 'app',
    preferred: true,
    title: 'Aplicativo autenticador',
  },
  {
    configured: true,
    description: 'Códigos para (11) •••• 4821',
    id: 'sms',
    kind: 'sms',
    title: 'SMS',
  },
  {
    configured: false,
    description: 'Uma chave física, por USB ou NFC',
    id: 'key',
    kind: 'key',
    title: 'Chave de segurança',
  },
]

export const settingsSecurity2Passkeys: SettingsSecurity2Passkey[] = [
  {
    addedAt: '12 mar 2026',
    id: 'macbook',
    lastUsed: 'hoje',
    name: 'MacBook Pro da Marina',
  },
  { addedAt: '28 jun 2026', id: 'iphone', name: 'iPhone 15' },
]
