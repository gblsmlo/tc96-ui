import { createFileRoute } from '@tanstack/react-router'
import { PageProfile } from '../../../pages/page-profile/page-profile.tsx'

export const Route = createFileRoute('/_app/settings/profile')({
  component: PageProfile,
  staticData: {
    parent: { href: '/settings', label: 'Configurações' },
    title: 'Perfil',
  },
})
