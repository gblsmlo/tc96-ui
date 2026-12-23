import { useNavigate } from '@tanstack/react-router'
import { Crm1 } from '@tc96/blocks/data/crm/crm-1'
import { PageFrame, Text } from '@tc96/ui/web'
import { contactsDefinition, useContacts } from './use-contacts.ts'

export function PageContacts() {
  const navigate = useNavigate()
  const contacts = useContacts({
    onOpen: (contactId) =>
      void navigate({ params: { contactId }, to: '/contacts/$contactId' }),
  })

  return (
    <PageFrame
      header={
        <Text render={<h1 />} size="lg" weight="semibold">
          Contatos
        </Text>
      }
    >
      <Crm1
        catalogs={{ tags: contacts.catalogs?.tags ?? [] }}
        definition={contactsDefinition}
        error={contacts.error}
        filtered={
          contacts.search !== '' ||
          Object.keys(contacts.state.filters).length > 0
        }
        onAction={contacts.onAction}
        onStateChange={contacts.onStateChange}
        pageCount={contacts.page?.pageCount}
        pending={contacts.pending}
        records={contacts.page?.records ?? []}
        search={contacts.search}
        state={contacts.state}
        total={contacts.page?.total}
      />
    </PageFrame>
  )
}
