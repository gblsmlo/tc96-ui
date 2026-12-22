import type { Login7FooterLink } from '@tc96/blocks/application/auth/login/login-7'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const footerLinks: Login7FooterLink[] = [
  { href: '/privacy', label: 'Privacidade' },
  { href: '/terms', label: 'Termos' },
  { href: '/status', label: propertyLabels.status },
]
