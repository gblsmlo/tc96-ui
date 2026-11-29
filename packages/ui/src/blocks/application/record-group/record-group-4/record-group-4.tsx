'use client'

import {
  ArrowSquareOutIcon,
  DotsThreeIcon,
  PlusIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import { AvatarGroup, AvatarGroupCount } from '@tc96/ui/avatar'
import { Badge } from '@tc96/ui/badge'
import { Button } from '@tc96/ui/button'
import { IconFrame } from '@tc96/ui/icon-frame'
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/ui/menu'
import {
  PersonAvatar,
  type PersonPropertyOption,
} from '@tc96/ui/patterns/properties/display/person/person-option-content'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupAction } from '@tc96/ui/patterns/records/group/composition/record-group-action/record-group-action'
import { RecordGroupItem } from '@tc96/ui/patterns/records/group/composition/record-group-item/record-group-item'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/ui/tooltip'
import { type ReactNode, useMemo } from 'react'

export interface RecordGroup4DocumentAction {
  destructive?: boolean
  icon?: ReactNode
  id: string
  label: string
}

export interface RecordGroup4Document {
  actions?: readonly RecordGroup4DocumentAction[]
  color?: string
  icon: ReactNode
  id: string
  meta?: string
  name: string
  sharedWith?: readonly PersonPropertyOption[]
}

export interface RecordGroup4Labels {
  access: string
  create: string
  documentActions: (name: string) => string
  empty: string
  loading: string
  open: string
  sharedWith: (names: readonly string[]) => string
  title: string
  viewAll: string
}

export type RecordGroup4LabelsOverride = Partial<RecordGroup4Labels>

export interface RecordGroup4Props {
  className?: string
  defaultOpen?: boolean
  documents: readonly RecordGroup4Document[]
  errors?: readonly string[]
  labels?: RecordGroup4LabelsOverride
  loading?: boolean
  members?: readonly PersonPropertyOption[]
  onCreate?: () => void
  onDocumentAction?: (documentId: string, actionId: string) => void
  onOpenChange?: (open: boolean) => void
  onOpenDocument: (id: string) => void
  onSharedWithChange?: (documentId: string, memberIds: string[]) => void
  onViewAll?: () => void
  open?: boolean
}

export const defaultRecordGroup4Labels: RecordGroup4Labels = {
  access: 'Access',
  create: 'New document',
  documentActions: (name) => `Actions for ${name}`,
  empty: 'No documents yet',
  loading: 'Loading documents',
  open: 'Open',
  sharedWith: (names) => `Shared with ${names.join(', ')}`,
  title: 'Documents',
  viewAll: 'View all',
}

export function resolveRecordGroup4Labels(
  labels?: RecordGroup4LabelsOverride,
): RecordGroup4Labels {
  return { ...defaultRecordGroup4Labels, ...labels }
}

const sharedWithVisible = 3

function SharedWith({
  label,
  people,
}: Readonly<{
  label: RecordGroup4Labels['sharedWith']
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
            data-slot="record-group-4-shared-with"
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

interface DocumentRowProps {
  document: RecordGroup4Document
  labels: RecordGroup4Labels
  members?: readonly PersonPropertyOption[]
  onDocumentAction?: (documentId: string, actionId: string) => void
  onOpenDocument: (id: string) => void
  onSharedWithChange?: (documentId: string, memberIds: string[]) => void
}

function AccessMenu({
  document,
  labels,
  members,
  onSharedWithChange,
}: Readonly<
  Pick<DocumentRowProps, 'document' | 'labels'> & {
    members: readonly PersonPropertyOption[]
    onSharedWithChange: (documentId: string, memberIds: string[]) => void
  }
>) {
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
        <UsersIcon aria-hidden />
        {labels.access}
      </MenuSubTrigger>
      <MenuSubPopup>
        {members.map((member) => (
          <MenuCheckboxItem
            checked={sharedIds.includes(member.value)}
            key={member.value}
            onCheckedChange={(checked) => toggle(member.value, checked)}
          >
            <span aria-hidden className="flex">
              <PersonAvatar option={member} size="xs" />
            </span>
            <span className="truncate">{member.label}</span>
          </MenuCheckboxItem>
        ))}
      </MenuSubPopup>
    </MenuSub>
  )
}

function DocumentMenu({
  document,
  labels,
  members,
  onDocumentAction,
  onOpenDocument,
  onSharedWithChange,
}: Readonly<DocumentRowProps>) {
  const actions = document.actions ?? []
  const safe = actions.filter((action) => !action.destructive)
  const destructive = actions.filter((action) => action.destructive)
  const select = (actionId: string) => onDocumentAction?.(document.id, actionId)

  return (
    <Menu>
      <MenuTrigger
        aria-label={labels.documentActions(document.name)}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={() => onOpenDocument(document.id)}>
          <ArrowSquareOutIcon aria-hidden />
          {labels.open}
        </MenuItem>
        {safe.map(({ icon, id, label }) => (
          <MenuItem key={id} onClick={() => select(id)}>
            {icon}
            {label}
          </MenuItem>
        ))}
        {members?.length && onSharedWithChange ? (
          <>
            <MenuSeparator />
            <AccessMenu
              document={document}
              labels={labels}
              members={members}
              onSharedWithChange={onSharedWithChange}
            />
          </>
        ) : null}
        {destructive.length > 0 ? <MenuSeparator /> : null}
        {destructive.map(({ icon, id, label }) => (
          <MenuItem key={id} onClick={() => select(id)} variant="destructive">
            {icon}
            {label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

function DocumentRow(props: Readonly<DocumentRowProps>) {
  const { document, labels, members, onOpenDocument, onSharedWithChange } =
    props
  const hasMenu =
    Boolean(document.actions?.length) ||
    Boolean(members?.length && onSharedWithChange)

  return (
    <RecordGroupItem
      interactive
      leading={
        <IconFrame color={document.color} shape="rounded" size="xs">
          {document.icon}
        </IconFrame>
      }
      title={
        <button
          className="max-w-full truncate rounded-sm text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => onOpenDocument(document.id)}
          type="button"
        >
          {document.name}
        </button>
      }
    >
      {document.sharedWith?.length ? (
        <SharedWith label={labels.sharedWith} people={document.sharedWith} />
      ) : null}
      {document.meta ? (
        <span className="truncate text-muted-foreground">{document.meta}</span>
      ) : null}
      {hasMenu ? <DocumentMenu {...props} /> : null}
    </RecordGroupItem>
  )
}

export function RecordGroup4({
  className,
  defaultOpen,
  documents,
  errors = [],
  labels: labelsProp,
  loading = false,
  members,
  onCreate,
  onDocumentAction,
  onOpenChange,
  onOpenDocument,
  onSharedWithChange,
  onViewAll,
  open,
}: Readonly<RecordGroup4Props>) {
  const labels = useMemo(
    () => resolveRecordGroup4Labels(labelsProp),
    [labelsProp],
  )
  const isEmpty = documents.length === 0

  return (
    <RecordGroup
      actions={
        onViewAll || onCreate ? (
          <>
            {onViewAll ? (
              <Button onClick={onViewAll} size="xs" variant="ghost">
                {labels.viewAll}
              </Button>
            ) : null}
            {onCreate ? (
              <RecordGroupAction
                icon={PlusIcon}
                label={labels.create}
                onClick={onCreate}
              />
            ) : null}
          </>
        ) : undefined
      }
      className={className}
      defaultOpen={defaultOpen}
      empty={isEmpty && errors.length === 0 && !loading}
      loading={loading}
      loadingLabel={labels.loading}
      onOpenChange={onOpenChange}
      open={open}
      title={
        <span className="inline-flex items-center gap-1.5">
          {labels.title}
          {loading ? null : (
            <>
              {' '}
              <Badge variant="outline">{documents.length}</Badge>
            </>
          )}
        </span>
      }
      variant="plain"
    >
      {errors.map((message) => (
        <p
          className="text-destructive-foreground text-sm"
          key={message}
          role="alert"
        >
          {message}
        </p>
      ))}
      {isEmpty && !loading && errors.length === 0 ? (
        <p className="text-muted-foreground text-sm">{labels.empty}</p>
      ) : null}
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
