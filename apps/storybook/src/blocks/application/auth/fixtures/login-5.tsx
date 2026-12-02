import { FingerprintIcon, KeyIcon } from '@phosphor-icons/react'
import type { Login5Method } from '@tc96/ui/blocks/application/auth/login-5'

export const loginMethods: Login5Method[] = [
  {
    icon: <FingerprintIcon aria-hidden="true" />,
    id: 'passkey',
    label: 'Entrar com chave de acesso',
  },
  {
    icon: <KeyIcon aria-hidden="true" />,
    id: 'sso',
    label: 'Entrar com SSO',
  },
]
