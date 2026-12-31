import { ChatTextIcon, DeviceMobileIcon, KeyIcon } from '@phosphor-icons/react'

export const passwordChangedAt = '14 ago 2026'

export const recoveryCodesLeft = 8

export const twoFactorMethods = [
  {
    configured: true,
    description: 'Adicionado em 3 fev 2026',
    icon: DeviceMobileIcon,
    id: 'app',
    preferred: true,
    title: 'Aplicativo autenticador',
  },
  {
    configured: true,
    description: 'Códigos para (11) •••• 4821',
    icon: ChatTextIcon,
    id: 'sms',
    preferred: false,
    title: 'SMS',
  },
  {
    configured: false,
    description: 'Uma chave física, por USB ou NFC',
    icon: KeyIcon,
    id: 'key',
    preferred: false,
    title: 'Chave de segurança',
  },
]

export const passkeys = [
  {
    addedAt: '12 mar 2026',
    id: 'macbook',
    lastUsed: 'hoje',
    name: 'MacBook Pro da Marina',
  },
  { addedAt: '28 jun 2026', id: 'iphone', name: 'iPhone 15' },
]
