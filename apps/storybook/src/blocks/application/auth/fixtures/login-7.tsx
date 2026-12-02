import type { Login7FooterLink } from '@tc96/ui/blocks/application/auth/login-7'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'

export const footerLinks: Login7FooterLink[] = [
  { href: '/privacy', label: 'Privacidade' },
  { href: '/terms', label: 'Termos' },
  { href: '/status', label: propertyLabels.status },
]
