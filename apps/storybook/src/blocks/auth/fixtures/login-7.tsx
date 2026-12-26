import type { Login7FooterLink } from '@tc96/blocks/auth/login/login-7'
import { propertyLabels } from '../../../config/vocabulary.ts'

export const footerLinks: Login7FooterLink[] = [
  { href: '/privacy', label: 'Privacidade' },
  { href: '/terms', label: 'Termos' },
  { href: '/status', label: propertyLabels.status },
]
