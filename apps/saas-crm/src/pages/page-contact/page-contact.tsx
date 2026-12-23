import { ArrowLeftIcon } from '@phosphor-icons/react'
import { getRouteApi, Link } from '@tanstack/react-router'
import { RecordPropertiesContacts1 } from '@tc96/blocks/application/record-properties/contacts/record-properties-contacts-1'
import {
  Avatar,
  AvatarFallback,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  SingleShell,
  Skeleton,
  Stack,
  Text,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import type { Contact } from '../../api/contacts.ts'
import { useContact } from './use-contact.ts'
import { recordPropertiesContacts1PtBr } from '../../texts/record-properties-contacts-1.ts'

const route = getRouteApi('/_app/contacts/$contactId')

const initialsOf = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

const backToContacts = (
  <Button
    className="self-start"
    render={<Link to="/contacts" />}
    size="sm"
    variant="ghost"
  >
    <ArrowLeftIcon aria-hidden="true" />
    Voltar para contatos
  </Button>
)

const valueOf = (contact: Contact) => ({
  company: contact.company,
  createdAt: contact.createdAt,
  email: contact.email,
  owner: contact.ownerId,
  phone: contact.phone,
  tags: contact.tagIds,
})

function Unavailable({
  children,
  description,
  title,
}: Readonly<{ children: ReactNode; description: string; title: string }>) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>
          <h1>{title}</h1>
        </EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>{children}</EmptyContent>
    </Empty>
  )
}

export function PageContact() {
  const { contactId } = route.useParams()
  const contact = useContact(contactId)
  const { record } = contact
  const { owners = [], tags = [] } = contact.catalogs ?? {}

  if (contact.notFound)
    return (
      <Unavailable
        description="Este contato não existe ou foi removido."
        title="Contato não encontrado"
      >
        {backToContacts}
      </Unavailable>
    )

  if (contact.error && !record)
    return (
      <Unavailable
        description="Verifique sua conexão e tente novamente."
        title="Não foi possível carregar o contato"
      >
        <Button onClick={contact.retry}>Tentar novamente</Button>
        {backToContacts}
      </Unavailable>
    )

  return (
    <SingleShell
      header={
        <>
          {backToContacts}
          {record ? (
            <Stack align="center" direction="row">
              <Avatar size="lg">
                <AvatarFallback>{initialsOf(record.name)}</AvatarFallback>
              </Avatar>
              <div className="grid min-w-0">
                <Text render={<h1 />} size="lg" weight="semibold">
                  {record.name}
                </Text>
                {record.company ? (
                  <Text foreground="muted" size="sm" truncate>
                    {record.company}
                  </Text>
                ) : null}
              </div>
            </Stack>
          ) : (
            <output aria-busy="true" aria-label="Carregando contato">
              <Skeleton className="h-10 w-64" />
            </output>
          )}
          {contact.writeFailed ? (
            <Text foreground="destructive" role="alert" size="sm">
              Não foi possível salvar a mudança. Tente de novo.
            </Text>
          ) : null}
        </>
      }
    >
      <RecordPropertiesContacts1
        {...recordPropertiesContacts1PtBr}
        ariaLabel="Propriedades do contato"
        loading={!record}
        onValueChange={(next, { id }) => {
          if (id === 'createdAt') return
          const field = ({ owner: 'ownerId', tags: 'tagIds' } as const)[
            id as 'owner' | 'tags'
          ]
          contact.change({ [field ?? id]: next[id] })
        }}
        options={{
          owner: owners.map(({ id, label }) => ({ label, value: id })),
          tags: tags.map(({ id, label }) => ({ label, value: id })),
        }}
        value={record ? valueOf(record) : undefined}
        locale="pt-BR"
      />
    </SingleShell>
  )
}
