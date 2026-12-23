import { useQuery } from '@tanstack/react-query'
import { type Crm1Props } from '@tc96/blocks/data/crm/crm-1'
import { extendCollection, initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import { contactCatalogsQuery, contactsQuery } from '../../api/contacts.ts'
import { contactsVocabulary } from '../../vocabulary.ts'
import { crm1DefinitionPtBr } from '../../texts/crm-1-definition.ts'

// This page only reads: no create, no archive. Companies and lead status have no data here.
const {
  actions: _actions,
  create: _create,
  defaults,
  filters: { lead: _lead, ...filters },
  savePreference: _savePreference,
  selection: _selection,
  views: _views,
  ...definition
} = extendCollection(crm1DefinitionPtBr, { change: contactsVocabulary })

export const contactsDefinition = {
  ...definition,
  defaults: { sort: defaults.sort },
  filters,
}

export const initialContactsState = initialCollectionState(contactsDefinition)

type ContactsAction = Parameters<
  NonNullable<Crm1Props<typeof contactsDefinition>['onAction']>
>[0]

export function useContacts({
  onOpen,
}: {
  onOpen: (contactId: string) => void
}) {
  const [state, setState] = useState(initialContactsState)
  const [search, setSearch] = useState('')
  const contacts = useQuery(contactsQuery(state, search))
  const catalogs = useQuery(contactCatalogsQuery)

  const onAction = (action: ContactsAction) => {
    switch (action.type) {
      case 'open':
        return onOpen(action.id)
      case 'retry':
        return void contacts.refetch()
      case 'event':
        setSearch(action.payload)
        setState((current) => ({ ...current, page: 1 }))
    }
  }

  return {
    catalogs: catalogs.data,
    error: contacts.isError && !contacts.isFetching,
    onAction,
    onStateChange: setState,
    page: contacts.data,
    pending: contacts.isPending || contacts.isPlaceholderData,
    search,
    state,
  }
}
