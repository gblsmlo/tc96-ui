import {
  KanbanCard,
  KanbanCardAction,
  KanbanCardBody,
  KanbanCardDescription,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/patterns/kanban-card/components/kanban-card'
import {
  ListRow,
  ListRowBody,
  ListRowDescription,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/patterns/list-view/components/list-row'
import { Fragment, type ReactNode } from 'react'

/** Renders the caption part of `DataCollection`. Takes prepared data through props; it never fetches or persists. */
export function DataCollectionCaption({
  parts,
}: Readonly<{
  /** The parts of the date to show. */
  parts: readonly string[]
}>) {
  return parts.map((part, index) => (
    <Fragment key={`${index}-${part}`}>
      {index > 0 ? <span aria-hidden="true"> · </span> : null}
      <span>{part}</span>
    </Fragment>
  ))
}

/** Renders the title value of a `DataCollection` record as a property display. Takes prepared values; it never fetches or edits them. */
export function DataCollectionTitleCell({
  caption,
  marks,
  title,
}: Readonly<{
  /** Secondary text under the title. */
  caption?: readonly string[]
  /** The `marks` a cell receives, after the title. */
  marks?: ReactNode
  /** Title of the element. */
  title: string
}>) {
  return (
    <span className="grid min-w-56 max-w-80 gap-0.5">
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="truncate font-medium">{title}</span>
        {marks}
      </span>
      {caption?.length ? (
        <span className="truncate text-muted-foreground tabular-nums">
          <DataCollectionCaption parts={caption} />
        </span>
      ) : null}
    </span>
  )
}

export interface DataCollectionListRowSelection {
  checked: boolean
  label: string
  onCheckedChange: (checked: boolean) => void
}

export interface DataCollectionListRowProps {
  /** Secondary text under the title. */
  caption?: readonly string[]
  /** The `fields` a list renderer receives. */
  fields?: ReactNode
  /** Icon rendered before the text. */
  icon?: ReactNode
  /** Whether the entry is marked read. */
  mark?: ReactNode
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: () => void
  /** The open label of the component. */
  openLabel?: string
  /** Selection state of the table. */
  selection?: DataCollectionListRowSelection
  /** Title of the element. */
  title: string
}

/** Renders the list row part of `DataCollection`. Takes prepared data through props; it never fetches or persists. */
export function DataCollectionListRow({
  caption,
  fields,
  icon,
  mark,
  onOpen,
  openLabel,
  selection,
  title,
}: Readonly<DataCollectionListRowProps>) {
  const heading = (
    <ListRowTitle>
      {onOpen ? (
        <ListRowOpenTrigger aria-label={openLabel} onClick={onOpen}>
          {title}
        </ListRowOpenTrigger>
      ) : (
        title
      )}
    </ListRowTitle>
  )

  return (
    <ListRow interactive={Boolean(onOpen)} selected={selection?.checked}>
      {selection || icon ? (
        <ListRowLeading>
          {selection ? (
            <ListRowSelect
              aria-label={selection.label}
              checked={selection.checked}
              onCheckedChange={(checked) =>
                selection.onCheckedChange(checked === true)
              }
            />
          ) : null}
          {icon}
        </ListRowLeading>
      ) : null}
      <ListRowBody>
        {mark ? (
          <ListRowHeader>
            {heading}
            <span className="flex shrink-0 items-center gap-2">{mark}</span>
          </ListRowHeader>
        ) : (
          heading
        )}
        {caption?.length ? (
          <ListRowDescription>
            <DataCollectionCaption parts={caption} />
          </ListRowDescription>
        ) : null}
      </ListRowBody>
      {fields ? <ListRowTrailing>{fields}</ListRowTrailing> : null}
    </ListRow>
  )
}

export interface DataCollectionKanbanField {
  id: string
  interactive?: boolean
  label: string
  value: ReactNode
}

export interface DataCollectionKanbanCardProps {
  /** Secondary text under the title. */
  caption: readonly string[]
  /** Fields shown on the row or card, in order. */
  fields?: readonly DataCollectionKanbanField[]
  /** Fields already drawn as `KanbanCardField`s, such as the `fields` a collection renderer receives; placed in the body after `fields`. */
  children?: ReactNode
  /** Content rendered at the bottom. */
  footer?: ReactNode
  /** The `marks` a kanban renderer receives, after the title. */
  marks?: ReactNode
  /** The `rowMenu` a kanban renderer receives, at the end of the header. */
  menu?: ReactNode
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: () => void
  /** The open label of the component. */
  openLabel?: string
  /** Title of the element. */
  title: string
}

/** Renders the kanban card part of `DataCollection`. Takes prepared data through props; it never fetches or persists. */
export function DataCollectionKanbanCard({
  caption,
  children,
  fields = [],
  footer,
  marks,
  menu,
  onOpen,
  openLabel,
  title,
}: Readonly<DataCollectionKanbanCardProps>) {
  return (
    <KanbanCard interactive={Boolean(onOpen)}>
      {onOpen ? (
        <KanbanCardOpenTrigger aria-label={openLabel} onClick={onOpen} />
      ) : null}
      <KanbanCardHeader>
        <KanbanCardTitle className="flex min-w-0 items-center gap-1.5">
          <span className="min-w-0 truncate">{title}</span>
          {marks}
        </KanbanCardTitle>
        <KanbanCardDescription className="truncate tabular-nums">
          <DataCollectionCaption parts={caption} />
        </KanbanCardDescription>
        {menu ? <KanbanCardAction>{menu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      <KanbanCardBody>
        {fields.map((field) => (
          <KanbanCardField key={field.id}>
            <KanbanCardFieldLabel>{field.label}</KanbanCardFieldLabel>
            <KanbanCardFieldValue interactive={field.interactive}>
              {field.value}
            </KanbanCardFieldValue>
          </KanbanCardField>
        ))}
        {children}
      </KanbanCardBody>
      {footer ? <KanbanCardFooter>{footer}</KanbanCardFooter> : null}
    </KanbanCard>
  )
}
