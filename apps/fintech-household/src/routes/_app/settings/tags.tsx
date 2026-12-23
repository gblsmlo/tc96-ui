import { createFileRoute } from '@tanstack/react-router'
import { PageTags } from '../../../pages/page-tags/page-tags.tsx'

export const Route = createFileRoute('/_app/settings/tags')({
  component: PageTags,
  staticData: {
    parent: { href: '/settings', label: 'Configurações' },
    title: 'Tags',
  },
})
