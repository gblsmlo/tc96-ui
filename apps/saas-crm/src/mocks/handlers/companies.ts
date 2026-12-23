import { http, HttpResponse } from 'msw/http'
import type { Company } from '../../api/companies.ts'
import { byArchived, listPage } from '../list-page.ts'
import { sectors } from '../records/companies.ts'
import { tags } from '../records/contacts.ts'
import { store } from '../store.ts'

const rules = {
  filters: { tags: (company: Company) => company.tagIds },
  sorts: {
    created: (a: Company, b: Company) => a.createdAt.localeCompare(b.createdAt),
    name: (a: Company, b: Company) => a.name.localeCompare(b.name, 'pt-BR'),
  },
}

const matching = (companies: readonly Company[], request: Request) => {
  const search = new URL(request.url).searchParams.get('search')
  if (!search) return companies
  const wanted = search.toLocaleLowerCase('pt-BR')
  return companies.filter(({ name }) =>
    name.toLocaleLowerCase('pt-BR').includes(wanted),
  )
}

export const companyHandlers = [
  http.get('/api/companies', ({ request }) =>
    HttpResponse.json(
      listPage(
        matching(byArchived(store.companies, request), request),
        request,
        rules,
      ),
    ),
  ),
  http.get('/api/companies/catalogs', () =>
    HttpResponse.json({ sectors, tags }),
  ),
]
