'use client'

import { ArrowSquareOutIcon, UsersIcon } from '@phosphor-icons/react'
import { AvatarGroup, AvatarGroupCount } from '@tc96/ui/avatar'
import { IconFrame } from '@tc96/ui/icon-frame'
import {
  MenuCheckboxItem,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from '@tc96/ui/menu'
import {
  PersonAvatar,
  type PersonPropertyOption,
} from '@tc96/ui/patterns/properties/display/person/person-option-content'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/records/group/composition/record-group-item/record-group-item'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/ui/tooltip'
import type { ReactNode } from 'react'
import { recordGroupMetaClassName } from '../../shared/classes'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { RecordGroupOpenTitle } from '../../shared/record-group-open-title'
import { RecordGroupRowMenu } from '../../shared/record-group-row-menu'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
  RecordGroupRowAction,
} from '../../shared/types'

export interface RecordGroupDocuments1Document {
  /** Actions of the row menu, after the Open action; destructive ones go last. */
  actions?: readonly RecordGroupRowAction[]
  /** Tint of the icon frame. */
  color?: string
  /** Icon rendered inside the icon frame. */
  icon: ReactNode
  /** Stable id of the document, reported by the callbacks. */
  id: string
  /** Prepared muted text shown before the row menu. */
  meta?: string
  /** Name of the document, shown as the button that opens it. */
  name: string
  /** People with access; up to three avatars show, then a count. */
  sharedWith?: readonly PersonPropertyOption[]
}

export interface RecordGroupDocuments1Labels extends RecordGroupBlockLabels {
  access: string
  rowActions: (name: string) => string
  open: string
  sharedWith: (names: readonly string[]) => string
}

export interface RecordGroupDocuments1Props extends RecordGroupBlockProps {
  /** Documents to list, already filtered and sorted. */
  documents: readonly RecordGroupDocuments1Document[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupDocuments1Labels>
  /** People the Access submenu lists as checkboxes; the submenu needs `onSharedWithChange` too. */
  members?: readonly PersonPropertyOption[]
  /** Called with the document id and the id of the chosen row action. */
  onDocumentAction?: (documentId: string, actionId: string) => void
  /** Called with the document id when its name or the Open action is pressed. */
  onOpenDocument: (id: string) => void
  /** Called with the document id and the ids of the members that should have access. */
  onSharedWithChange?: (documentId: string, memberIds: string[]) => void
}

export const defaultRecordGroupDocuments1Labels: RecordGroupDocuments1Labels = {
  ...defaultRecordGroupBlockLabels,
  access: 'Access',
  add: 'New document',
  rowActions: (name) => `Actions for ${name}`,
  empty: 'No documents yet',
  loading: 'Loading documents',
  open: 'Open',
  sharedWith: (names) => `Shared with ${names.join(', ')}`,
  title: 'Documents',
}

const openActionId = 'open'

const sharedWithVisible = 3

function SharedWith({
  label,
  people,
}: Readonly<{
  label: RecordGroupDocuments1Labels['sharedWith']
  people: readonly PersonPropertyOption[]
}>) {
  const name = label(people.map((person) => person.label))
  const hidden = people.length - sharedWithVisible

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <AvatarGroup
            aria-label={name}
            className="shrink-0 text-[0.625rem] [--avatar-size:--spacing(6)]"
            data-slot="record-group-documents-1-shared-with"
            role="img"
          />
        }
      >
        {people.slice(0, sharedWithVisible).map((person) => (
          <PersonAvatar key={person.value} option={person} size="sm" />
        ))}
        {hidden > 0 ? <AvatarGroupCount>+{hidden}</AvatarGroupCount> : null}
      </TooltipTrigger>
      <TooltipPopup>{name}</TooltipPopup>
    </Tooltip>
  )
}

function AccessMenu({
  document,
  label,
  members,
  onSharedWithChange,
}: Readonly<{
  document: RecordGroupDocuments1Document
  label: string
  members: readonly PersonPropertyOption[]
  onSharedWithChange: (documentId: string, memberIds: string[]) => void
}>) {
  const sharedIds = (document.sharedWith ?? []).map((person) => person.value)
  const toggle = (memberId: string, checked: boolean) =>
    onSharedWithChange(
      document.id,
      checked
        ? [...sharedIds, memberId]
        : sharedIds.filter((id) => id !== memberId),
    )

  return (
    <MenuSub>
      <MenuSubTrigger>
        <UsersIcon aria-hidden="true" />
        {label}
      </MenuSubTrigger>
      <MenuSubPopup>
        {members.map((member) => (
          <MenuCheckboxItem
            checked={sharedIds.includes(member.value)}
            key={member.value}
            onCheckedChange={(checked) => toggle(member.value, checked)}
          >
            <span aria-hidden="true" className="flex">
              <PersonAvatar option={member} size="xs" />
            </span>
            <span className="truncate">{member.label}</span>
          </MenuCheckboxItem>
        ))}
      </MenuSubPopup>
    </MenuSub>
  )
}

interface DocumentRowProps {
  document: RecordGroupDocuments1Document
  labels: RecordGroupDocuments1Labels
  members?: readonly PersonPropertyOption[]
  onDocumentAction?: (documentId: string, actionId: string) => void
  onOpenDocument: (id: string) => void
  onSharedWithChange?: (documentId: string, memberIds: string[]) => void
}

function DocumentRow({
  document,
  labels,
  members,
  onDocumentAction,
  onOpenDocument,
  onSharedWithChange,
}: Readonly<DocumentRowProps>) {
  const actions: readonly RecordGroupRowAction[] = [
    {
      icon: <ArrowSquareOutIcon aria-hidden="true" />,
      id: openActionId,
      label: labels.open,
    },
    ...(document.actions ?? []),
  ]

  return (
    <RecordGroupItem
      interactive
      leading={
        <IconFrame color={document.color} shape="rounded" size="xs">
          {document.icon}
        </IconFrame>
      }
      title={
        <RecordGroupOpenTitle onClick={() => onOpenDocument(document.id)}>
          {document.name}
        </RecordGroupOpenTitle>
      }
    >
      {document.sharedWith?.length ? (
        <SharedWith label={labels.sharedWith} people={document.sharedWith} />
      ) : null}
      {document.meta ? (
        <span className={recordGroupMetaClassName}>{document.meta}</span>
      ) : null}
      <RecordGroupRowMenu
        actions={actions}
        label={labels.rowActions(document.name)}
        onAction={(actionId) =>
          actionId === openActionId
            ? onOpenDocument(document.id)
            : onDocumentAction?.(document.id, actionId)
        }
      >
        {members?.length && onSharedWithChange ? (
          <AccessMenu
            document={document}
            label={labels.access}
            members={members}
            onSharedWithChange={onSharedWithChange}
          />
        ) : null}
      </RecordGroupRowMenu>
    </RecordGroupItem>
  )
}

/** The documents of a record: a `RecordGroup` with one `RecordGroupItem` per document, with an `IconFrame` leading, the name as the button that opens it, the people it is shared with as an avatar group, a meta text and the row menu with an Open action and an Access submenu. It holds no state and opens no dialog; every action leaves through a callback. */
export function RecordGroupDocuments1({
  documents,
  labels: labelsProp,
  members,
  onDocumentAction,
  onOpenDocument,
  onSharedWithChange,
  ...props
}: Readonly<RecordGroupDocuments1Props>) {
  const labels = { ...defaultRecordGroupDocuments1Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, documents.length)}>
      {documents.map((document) => (
        <DocumentRow
          document={document}
          key={document.id}
          labels={labels}
          members={members}
          onDocumentAction={onDocumentAction}
          onOpenDocument={onOpenDocument}
          onSharedWithChange={onSharedWithChange}
        />
      ))}
    </RecordGroup>
  )
}
