import { useQuery } from '@tanstack/react-query'
import { type Crm2Props } from '@tc96/blocks/data/crm/crm-2'
import { initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import { companiesQuery, companyCatalogsQuery } from '../../api/companies.ts'
import { crm2DefinitionPtBr } from '../../texts/crm-2-definition.ts'

// This page only reads: no create, no archive, no sector change. Lead status has no data here.
const {
  actions: _actions,
  create: _create,
  defaults,
  filters: { lead: _lead, ...filters },
  savePreference: _savePreference,
  selection: _selection,
  views: _views,
  ...definition
} = crm2DefinitionPtBr

export const companiesDefinition = {
  ...definition,
  defaults: { sort: defaults.sort },
  filters,
}

export const initialCompaniesState = initialCollectionState(companiesDefinition)

type CompaniesAction = Parameters<
  NonNullable<Crm2Props<typeof companiesDefinition>['onAction']>
>[0]

export function useCompanies() {
  const [state, setState] = useState(initialCompaniesState)
  const [search, setSearch] = useState('')
  const companies = useQuery(companiesQuery(state, search))
  const catalogs = useQuery(companyCatalogsQuery)

  const onAction = (action: CompaniesAction) => {
    switch (action.type) {
      case 'retry':
        return void companies.refetch()
      case 'event':
        setSearch(action.payload)
        setState((current) => ({ ...current, page: 1 }))
    }
  }

  return {
    catalogs: catalogs.data,
    error: companies.isError && !companies.isFetching,
    onAction,
    onStateChange: setState,
    page: companies.data,
    pending: companies.isPending || companies.isPlaceholderData,
    search,
    state,
  }
}
