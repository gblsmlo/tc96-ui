import { createFileRoute } from '@tanstack/react-router'
import { PageAccounts } from '../../../pages/page-accounts/page-accounts.tsx'

export const Route = createFileRoute('/_app/accounts/')({
  component: PageAccounts,
  staticData: { title: 'Contas' },
})
