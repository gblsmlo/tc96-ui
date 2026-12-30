import {
  ArchiveIcon,
  ArrowSquareOutIcon,
  DotsThreeIcon,
  PushPinIcon,
  PushPinSlashIcon,
} from '@phosphor-icons/react'
import {
  DateProperty,
  PersonProperty,
  type PersonPropertyOption,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { ptBRPropertyLabels } from '../../properties/properties-labels.ts'
import {
  type DocumentRecord,
  formatCreatedAt,
  kindOptionOf,
} from '../fixtures/documents'
import { people } from '../fixtures/tasks'

export interface DocumentActions {
  onArchive: (id: string) => void
  onOpen: (id: string) => void
  onTogglePin: (id: string) => void
}

const owners: readonly PersonPropertyOption<string>[] = people.map(
  (person) => ({
    fallback: person.initials,
    label: person.name,
    value: person.id,
  }),
)

function DocumentMenu({
  actions,
  document,
}: Readonly<{
  actions: DocumentActions
  document: DocumentRecord
}>) {
  const PinToggleIcon = document.pinned ? PushPinSlashIcon : PushPinIcon
  return (
    <Menu>
      <MenuTrigger
        aria-label={`Ações de ${document.title}`}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={() => actions.onOpen(document.id)}>
          <ArrowSquareOutIcon aria-hidden="true" />
          Abrir
        </MenuItem>
        <MenuItem onClick={() => actions.onTogglePin(document.id)}>
          <PinToggleIcon aria-hidden="true" />
          {document.pinned ? 'Desafixar' : 'Fixar'}
        </MenuItem>
        <MenuSeparator />
        <MenuItem
          onClick={() => actions.onArchive(document.id)}
          variant="destructive"
        >
          <ArchiveIcon aria-hidden="true" />
          Arquivar
        </MenuItem>
      </MenuPopup>
    </Menu>
  )
}

function KindIcon({
  className,
  document,
}: Readonly<{ className?: string; document: DocumentRecord }>) {
  const Icon = kindOptionOf(document.kind).icon
  return <Icon aria-hidden="true" className={className} />
}

export const renderDocumentCard =
  (actions: DocumentActions) => (document: DocumentRecord) => (
    <Card
      className="h-full min-h-52 overflow-hidden"
      render={<article aria-label={document.title} />}
    >
      <CardHeader className="p-4">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <Text className="flex min-w-0 items-center gap-1" size="xs" truncate>
            <KindIcon
              aria-hidden="true"
              className="size-3"
              document={document}
            />
            <span className="truncate">
              {kindOptionOf(document.kind).label}
            </span>
          </Text>
          <DocumentMenu actions={actions} document={document} />
        </div>
        <CardTitle className="truncate" render={<h2>{document.title}</h2>} />
        <CardDescription
          className="line-clamp-3"
          render={<p>{document.excerpt}</p>}
        />
      </CardHeader>
      <Separator className="mt-auto" />
      <CardFooter className="min-w-0 justify-between gap-3 px-4 py-3">
        <DateProperty
          ariaLabel="Criado em"
          className="text-muted-foreground text-xs"
          displayLabel={formatCreatedAt(document.createdAt)}
          readOnly
          value={document.createdAt.slice(0, 10)}
          variant="plain"
          labels={ptBRPropertyLabels.date}
        />
        <PersonProperty
          placeholder="Sem responsável"
          ariaLabel="Dono"
          avatarSize="sm"
          display="avatar"
          options={owners}
          readOnly
          value={document.ownerId}
          variant="plain"
        />
      </CardFooter>
    </Card>
  )
