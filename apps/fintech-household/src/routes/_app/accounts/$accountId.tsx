import { createFileRoute } from '@tanstack/react-router'
import { PageAccount } from '../../../pages/page-account/page-account.tsx'
import { monthSearch } from '../../-search.ts'

export const Route = createFileRoute('/_app/accounts/$accountId')({
  component: PageAccount,
  staticData: {
    parent: { href: '/accounts', label: 'Contas' },
    title: 'Conta',
  },
  validateSearch: monthSearch,
})
