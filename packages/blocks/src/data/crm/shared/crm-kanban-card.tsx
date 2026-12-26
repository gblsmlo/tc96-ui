'use client'

import {
  BuildingsIcon,
  ChatCircleIcon,
  FileTextIcon,
  type Icon,
  ListChecksIcon,
  UserIcon,
} from '@phosphor-icons/react'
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
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { createContext, type ReactNode, useContext } from 'react'
import type { DataCollectionPerson } from '../../shared/collection/types'
import type { CrmPartyKind, CrmRelatedCounts, CrmRelatedKind } from './types'

const OnCardContext = createContext(false)

/** Whether a cell is drawn on a card, where the icon of a field sits beside its label and the cell leaves its own out. */
export const useOnCrmCard = () => useContext(OnCardContext)

/** Renders whether a record is a person or a company. */
export function CrmPartyKindProperty({
  ariaLabel,
  texts,
  value,
}: Readonly<{
  ariaLabel: string
  texts: Readonly<Record<CrmPartyKind, string>>
  value: CrmPartyKind
}>) {
  const onCard = useOnCrmCard()
  return (
    <SelectProperty
      ariaLabel={ariaLabel}
      options={[
        {
          icon: onCard ? undefined : UserIcon,
          label: texts.person,
          value: 'person',
        },
        {
          icon: onCard ? undefined : BuildingsIcon,
          label: texts.company,
          value: 'company',
        },
      ]}
      readOnly
      value={value}
      variant="plain"
    />
  )
}

export interface CrmKanbanCardTexts {
  readonly comments: string
  readonly createComment: string
  readonly createDocument: string
  readonly createTask: string
  readonly documents: string
  readonly noOwner: string
  readonly openRecord: string
  readonly owner: string
  readonly tasks: string
  readonly viewComments: string
  readonly viewDocuments: string
  readonly viewTasks: string
}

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
  create: keyof CrmKanbanCardTexts
  icon: Icon
  kind: CrmRelatedKind
  label: keyof CrmKanbanCardTexts
  view: keyof CrmKanbanCardTexts
}[]

export interface CrmKanbanCardProps {
  /** The fields the collection draws from `layouts.kanban`. */
  readonly fields: ReactNode
  readonly onCreateRelated: (kind: CrmRelatedKind) => void
  readonly onOpen: () => void
  /** Without it the owner is read-only. */
  readonly onOwnerChange?: (ownerId: string | null) => void
  readonly onViewRelated: (kind: CrmRelatedKind) => void
  readonly ownerId: string | null
  readonly owners: readonly DataCollectionPerson[]
  readonly relatedCounts: CrmRelatedCounts
  readonly rowMenu: ReactNode
  /** What the record is about, cut at two lines. */
  readonly summary: string | null
  readonly texts: CrmKanbanCardTexts
  readonly title: string
}

/** The kanban card of the CRM blocks: the title that opens the record, its summary, the row menu, the fields, the counts of its tasks, comments and documents, each with a menu, and the avatar of its owner. */
export function CrmKanbanCard({
  fields,
  onCreateRelated,
  onOpen,
  onOwnerChange,
  onViewRelated,
  ownerId,
  owners,
  relatedCounts,
  rowMenu,
  summary,
  texts,
  title,
}: CrmKanbanCardProps) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={texts.openRecord.replace('{label}', title)}
        onClick={onOpen}
      />
      <KanbanCardHeader>
        <KanbanCardTitle className="min-w-0 truncate">{title}</KanbanCardTitle>
        {summary ? (
          <KanbanCardDescription className="line-clamp-2">
            {summary}
          </KanbanCardDescription>
        ) : null}
        {rowMenu ? <KanbanCardAction>{rowMenu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      <OnCardContext value>
        <KanbanCardBody>{fields}</KanbanCardBody>
      </OnCardContext>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          {relatedItems.map(({ create, icon: ItemIcon, kind, label, view }) => (
            <Menu key={kind}>
              <MenuTrigger
                render={
                  <KanbanCardActionButton
                    aria-label={texts[label]
                      .replace('{label}', title)
                      .replace('{count}', String(relatedCounts[kind]))}
                  />
                }
              >
                <ItemIcon aria-hidden="true" />
                <span className="tabular-nums">{relatedCounts[kind]}</span>
              </MenuTrigger>
              <MenuPopup align="start">
                <MenuItem onClick={() => onCreateRelated(kind)}>
                  {texts[create]}
                </MenuItem>
                <MenuItem onClick={() => onViewRelated(kind)}>
                  {texts[view]}
                </MenuItem>
              </MenuPopup>
            </Menu>
          ))}
        </KanbanCardControl>
        <KanbanCardControl className="ml-auto">
          <PersonProperty
            ariaLabel={texts.owner}
            avatarSize="sm"
            display="avatar"
            onValueChange={onOwnerChange}
            options={owners.map((owner) => ({
              imageUrl: owner.imageUrl,
              label: owner.label,
              value: owner.id,
            }))}
            placeholder={texts.noOwner}
            value={ownerId}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}
