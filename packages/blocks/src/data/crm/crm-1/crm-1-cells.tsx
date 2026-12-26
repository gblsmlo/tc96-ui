'use client'

import {
  BuildingsIcon,
  ChatCircleIcon,
  FileTextIcon,
  type Icon,
  IdentificationCardIcon,
  ListChecksIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type {
  CollectionCellProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import {
  KanbanCard,
  KanbanCardAction,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/patterns/kanban-card/components/kanban-card'
import { PersonProperty } from '@tc96/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import {
  propertyIcons,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { createContext, useContext } from 'react'
import type { crm1Definition } from './crm-1-definition'
import type { Crm1PartsOptions, CrmContactsRelatedKind } from './types'

/** On a card the icon of a field sits beside its label, so the cell leaves its own out. */
const OnCardContext = createContext(false)

type Crm1CellProps = CollectionCellProps<
  typeof crm1Definition,
  Crm1PartsOptions
>

/** Renders the name of a contact, with the archived mark when archived. */
export function Crm1NameCell({ record, texts }: Crm1CellProps) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{record.name}</span>
      {record.archived ? (
        <span className="shrink-0 text-muted-foreground">{texts.archived}</span>
      ) : null}
    </span>
  )
}

/** Renders whether a contact is a person or a company. */
export function Crm1KindCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.kind}
      options={[
        { icon: UserIcon, label: texts.person, value: 'person' },
        { icon: BuildingsIcon, label: texts.company, value: 'company' },
      ]}
      readOnly
      value={record.kind}
      variant="plain"
    />
  )
}

/** Renders the stage of a contact, or `texts.noStage`; an unarchived contact offers the stages and reports an `edit` of `stageId`. */
export function Crm1StageCell({
  labels,
  options,
  record,
  report,
  texts,
}: Crm1CellProps) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.stage}
      onValueChange={
        record.archived
          ? undefined
          : (stageId) =>
              report({
                field: 'stageId',
                id: record.id,
                type: 'edit',
                value: stageId,
              })
      }
      options={options.stages.map((stage) => ({
        ...statusAppearance[stage.category ?? 'todo'],
        label: stage.label,
        value: stage.id,
      }))}
      placeholder={texts.noStage}
      value={record.stageId}
    />
  )
}

/** Renders the e-mail of a contact, copyable, or `texts.noEmail`. */
export function Crm1EmailCell({ labels, record, texts }: Crm1CellProps) {
  const onCard = useContext(OnCardContext)
  return (
    <TextProperty
      ariaLabel={labels.columns.email}
      copyable
      icon={onCard ? undefined : propertyIcons.email}
      labels={{ copy: texts.copyEmail, fallback: texts.noEmail }}
      value={record.email}
      variant="plain"
    />
  )
}

/** Renders the phone of a contact, copyable, or `texts.noPhone`. */
export function Crm1PhoneCell({ labels, record, texts }: Crm1CellProps) {
  const onCard = useContext(OnCardContext)
  return (
    <TextProperty
      ariaLabel={labels.columns.phone}
      copyable
      icon={onCard ? undefined : propertyIcons.phone}
      labels={{ copy: texts.copyPhone, fallback: texts.noPhone }}
      value={record.phone}
      variant="plain"
    />
  )
}

/** Renders the CPF or CNPJ of a contact, copyable, or `texts.noDocument`. */
export function Crm1DocumentCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.document}
      copyable
      icon={IdentificationCardIcon}
      labels={{ copy: texts.copyDocument, fallback: texts.noDocument }}
      value={record.document}
      variant="plain"
    />
  )
}

/** Renders the tags of a contact as a count badge, or `texts.noTags`. */
export function Crm1TagsCell({
  catalogs,
  labels,
  record,
  texts,
}: Crm1CellProps) {
  if (record.tagIds.length === 0)
    return <span className="text-muted-foreground">{texts.noTags}</span>
  const options = (catalogs.tags ?? [])
    .filter((tag) => record.tagIds.includes(tag.id))
    .map((tag) => ({ label: tag.label, value: tag.id }))
  if (options.length === 0) return null
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      options={options}
      readOnly
      value={options.map((option) => option.value)}
      variant="badge"
    />
  )
}

type Crm1RecordProps = CollectionRecordProps<
  typeof crm1Definition,
  Crm1PartsOptions
>

const relatedItems = [
  {
    create: 'createTask',
    icon: ListChecksIcon,
    kind: 'task',
    label: 'tasks',
    view: 'viewTasks',
  },
  {
    create: 'createComment',
    icon: ChatCircleIcon,
    kind: 'comment',
    label: 'comments',
    view: 'viewComments',
  },
  {
    create: 'createDocument',
    icon: FileTextIcon,
    kind: 'document',
    label: 'documents',
    view: 'viewDocuments',
  },
] as const satisfies readonly {
  create: keyof Crm1RecordProps['texts']
  icon: Icon
  kind: CrmContactsRelatedKind
  label: keyof Crm1RecordProps['texts']
  view: keyof Crm1RecordProps['texts']
}[]

/** The tasks, comments and documents of a contact: one count each, whose menu reports `createRelated` or `viewRelated`. */
function RelatedMenus({
  record,
  report,
  texts,
}: Pick<Crm1RecordProps, 'record' | 'report' | 'texts'>) {
  return relatedItems.map(({ create, icon: ItemIcon, kind, label, view }) => {
    const count = record.relatedCounts[kind]
    const payload = { id: record.id, kind }
    return (
      <Menu key={kind}>
        <MenuTrigger
          render={
            <KanbanCardActionButton
              aria-label={texts[label]
                .replace('{label}', record.name)
                .replace('{count}', String(count))}
            />
          }
        >
          <ItemIcon aria-hidden="true" />
          <span className="tabular-nums">{count}</span>
        </MenuTrigger>
        <MenuPopup align="start">
          <MenuItem
            onClick={() =>
              report({ event: 'createRelated', payload, type: 'event' })
            }
          >
            {texts[create]}
          </MenuItem>
          <MenuItem
            onClick={() =>
              report({ event: 'viewRelated', payload, type: 'event' })
            }
          >
            {texts[view]}
          </MenuItem>
        </MenuPopup>
      </Menu>
    )
  })
}

/** Renders a contact as a kanban card: the name that opens it, its kind and document, the row menu, the `fields` the collection draws from `layouts.kanban`, the counts of what belongs to it and the avatar of its owner. */
export function Crm1KanbanCard({
  fields,
  options,
  record,
  report,
  rowMenu,
  texts,
}: Crm1RecordProps) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={texts.openRecord.replace('{label}', record.name)}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
      <KanbanCardHeader>
        <KanbanCardTitle className="min-w-0 truncate">
          {record.name}
        </KanbanCardTitle>
        <KanbanCardDescription className="truncate tabular-nums">
          {[texts[record.kind], record.document].filter(Boolean).join(' · ')}
        </KanbanCardDescription>
        {rowMenu ? <KanbanCardAction>{rowMenu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      <OnCardContext value>
        <KanbanCardBody>{fields}</KanbanCardBody>
      </OnCardContext>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <RelatedMenus record={record} report={report} texts={texts} />
        </KanbanCardControl>
        <KanbanCardControl className="ml-auto">
          <PersonProperty
            ariaLabel={texts.owner}
            avatarSize="sm"
            display="avatar"
            onValueChange={
              record.archived
                ? undefined
                : (ownerId) =>
                    report({
                      field: 'ownerId',
                      id: record.id,
                      type: 'edit',
                      value: ownerId,
                    })
            }
            options={options.owners.map((owner) => ({
              imageUrl: owner.imageUrl,
              label: owner.label,
              value: owner.id,
            }))}
            placeholder={texts.noOwner}
            value={record.ownerId}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}
