import { Crm2 } from '@tc96/blocks/data/crm/crm-2'
import { PageFrame } from '@tc96/ui/web'
import { companiesDefinition, useCompanies } from './use-companies.ts'

export function PageCompanies() {
  const companies = useCompanies()
  const { sectors = [], tags = [] } = companies.catalogs ?? {}
  // A variable, because without the sector action the types of the definition lose
  // `sectors`, which the sector cell of the block still reads.
  const catalogs = { sectors, tags }

  return (
    <PageFrame>
      <Crm2
        className="**:data-[slot=collection-toolbar-title]:sr-only"
        catalogs={catalogs}
        definition={companiesDefinition}
        error={companies.error}
        filtered={
          companies.search !== '' ||
          Object.keys(companies.state.filters).length > 0
        }
        onAction={companies.onAction}
        onStateChange={companies.onStateChange}
        pageCount={companies.page?.pageCount}
        pending={companies.pending}
        records={companies.page?.records ?? []}
        search={companies.search}
        state={companies.state}
        total={companies.page?.total}
        locale="pt-BR"
      />
    </PageFrame>
  )
}
