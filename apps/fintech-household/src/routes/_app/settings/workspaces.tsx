import { createFileRoute } from '@tanstack/react-router'
import { PageWorkspaces } from '../../../pages/page-workspaces/page-workspaces.tsx'

export const Route = createFileRoute('/_app/settings/workspaces')({
  component: PageWorkspaces,
  staticData: {
    parent: { href: '/settings', label: 'Configurações' },
    title: 'Workspaces',
  },
})
