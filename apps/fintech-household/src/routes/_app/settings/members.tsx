import { createFileRoute } from '@tanstack/react-router'
import { PageMembers } from '../../../pages/page-members/page-members.tsx'

export const Route = createFileRoute('/_app/settings/members')({
  component: PageMembers,
  staticData: {
    parent: { href: '/settings', label: 'Configurações' },
    title: 'Membros',
  },
})
