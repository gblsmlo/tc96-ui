import { createFileRoute } from '@tanstack/react-router'
import { companiesQuery, companyCatalogsQuery } from '../../api/companies.ts'
import { PageCompanies } from '../../pages/page-companies/page-companies.tsx'
import { initialCompaniesState } from '../../pages/page-companies/use-companies.ts'

export const Route = createFileRoute('/_app/companies')({
  component: PageCompanies,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(companiesQuery(initialCompaniesState, ''))
    void queryClient.prefetchQuery(companyCatalogsQuery)
  },
  staticData: { body: 'fill', title: 'Empresas' },
})
