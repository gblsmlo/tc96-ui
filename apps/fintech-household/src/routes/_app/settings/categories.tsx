import { createFileRoute } from '@tanstack/react-router'
import { PageCategories } from '../../../pages/page-categories/page-categories.tsx'

export const Route = createFileRoute('/_app/settings/categories')({
  component: PageCategories,
  staticData: {
    parent: { href: '/settings', label: 'Configurações' },
    title: 'Categorias',
  },
})
