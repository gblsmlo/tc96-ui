import { CaretDownIcon, CaretRightIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { cn } from '@tc96/utils'
import {
  type ComponentPropsWithoutRef,
  createContext,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useContext,
} from 'react'
import { interactiveDescendants } from '../../layout-shared/lib/interactive-descendants'
import { openFromPlainArea } from '../../layout-shared/lib/open-from-plain-area'
import type { CollectionDensity } from '../../layout-shared/types/density'
import { useDataListColumnStyle } from './data-list-column-sizing'

export const DataListRowHeadingLevelContext = createContext<2 | 3>(3)

export interface DataListRowTree {
  readonly depth: number
  readonly expandable: boolean
  readonly expanded: boolean
  readonly label: string
  readonly onExpandedChange: (expanded: boolean) => void
}

export const DataListRowTreeContext = createContext<DataListRowTree | null>(
  null,
)

const EXPAND_INDENT_PX = 20

export type { CollectionDensity }

/** Props of `DataListRow`. */
export interface DataListRowProps extends ComponentPropsWithoutRef<'article'> {
  /** Row height, shared with the tables. */
  density?: CollectionDensity
  /** Adds the hover fill; set it when the row holds a `DataListRowOpenTrigger`. */
  interactive?: boolean
  /**
   * Paints the row as selected and sets `data-state="selected"`; the
   * selection state is the consumer's.
   */
  selected?: boolean
}
export type DataListRowActionProps = ComponentPropsWithoutRef<'div'>
export type DataListRowBodyProps = ComponentPropsWithoutRef<'div'>
export type DataListRowContentProps = ComponentPropsWithoutRef<'div'>
export type DataListRowDescriptionProps = ComponentPropsWithoutRef<'span'>
export type DataListRowExpandToggleProps = ComponentPropsWithoutRef<'span'>
/** Props of `DataListRowField`. */
export interface DataListRowFieldProps extends ComponentPropsWithoutRef<'div'> {
  /** Shows the field below `lg`. */
  always?: boolean
  /** Id of the header column the field sits under; the field follows its width when a person resizes it. */
  columnId?: string
  /** Spaces its children like the `DataListHeaderCell`s, so each one sits under its header column. */
  columns?: boolean
}
export type DataListRowFooterProps = ComponentPropsWithoutRef<'footer'>
export type DataListRowHeaderProps = ComponentPropsWithoutRef<'header'>
export type DataListRowLeadingProps = ComponentPropsWithoutRef<'div'>
/** Props of `DataListRowSelect`. */
export interface DataListRowSelectProps extends Omit<
  ComponentPropsWithoutRef<typeof Checkbox>,
  'children'
> {
  /**
   * Media that the checkbox replaces on hover, focus, checked and touch;
   * without it the checkbox is plain.
   */
  children?: ReactNode
}
export type DataListRowTitleProps = ComponentPropsWithoutRef<'h3'>
export type DataListRowOpenTriggerProps = ComponentPropsWithoutRef<'button'>
export type DataListRowTrailingProps = ComponentPropsWithoutRef<'div'>

const openListRow = (event: MouseEvent<HTMLDivElement>) =>
  openFromPlainArea(
    event,
    '[data-slot="data-list-row"]',
    '[data-slot="data-list-row-open-trigger"]',
  )

function PlainArea({
  className,
  onClick,
  ...props
}: ComponentPropsWithoutRef<'div'>): ReactElement {
  return (
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events -- a mouse-only mirror of the stretched title trigger, which is the keyboard path
    <div
      className={cn(
        'pointer-events-none relative z-10',
        interactiveDescendants,
        className,
      )}
      onClick={onClick ?? openListRow}
      {...props}
    />
  )
}

const listRowDensity: Record<CollectionDensity, string> = {
  comfortable: 'min-h-14 py-3',
  compact: 'py-1',
  medium: 'min-h-11 py-2',
}

/**
 * The structural row of the list: an `article` with slots and no content
 * props. The consumer fills the slots.
 */
export function DataListRow({
  className,
  density = 'medium',
  interactive = true,
  selected = false,
  ...props
}: DataListRowProps): ReactElement {
  const tree = useContext(DataListRowTreeContext)

  return (
    <article
      className={cn(
        'group/data-list-row relative flex min-h-9 min-w-0 items-center gap-3 overflow-hidden rounded-lg px-1.5',
        listRowDensity[density],
        interactive && 'hover:bg-muted/50',
        selected && 'bg-muted hover:bg-muted',
        className,
      )}
      data-density={density}
      data-depth={tree?.depth}
      data-interactive={interactive ? '' : undefined}
      data-slot="data-list-row"
      data-state={selected ? 'selected' : undefined}
      {...props}
    />
  )
}

/**
 * Selection checkbox of the row, optionally swapped with its leading media.
 */
export function DataListRowSelect({
  children,
  className,
  ...props
}: DataListRowSelectProps): ReactElement {
  if (!children)
    return (
      <span
        className={cn('me-3 flex shrink-0 items-center', className)}
        data-slot="data-list-row-select"
      >
        <Checkbox {...props} />
      </span>
    )

  return (
    <span
      className={cn(
        'group/data-list-row-select grid shrink-0 place-items-center',
        className,
      )}
      data-reveal=""
      data-slot="data-list-row-select"
    >
      <span
        className="col-start-1 row-start-1 flex transition-opacity group-focus-within/data-list-row:opacity-0 group-hover/data-list-row:opacity-0 group-has-[[data-checked]]/data-list-row-select:opacity-0 pointer-coarse:opacity-0"
        data-slot="data-list-row-select-media"
      >
        {children}
      </span>
      <span className="col-start-1 row-start-1 flex opacity-0 transition-opacity group-focus-within/data-list-row:opacity-100 group-hover/data-list-row:opacity-100 group-has-[[data-checked]]/data-list-row-select:opacity-100 pointer-coarse:opacity-100">
        <Checkbox {...props} />
      </span>
    </span>
  )
}

/**
 * The caret that expands and collapses the row's sub-rows, indented 20px per
 * depth. It renders only inside a `DataList` with `getSubRecords`; a row with
 * no sub-rows keeps an empty space of the same size, so every title lines up.
 */
export function DataListRowExpandToggle({
  className,
  style,
  ...props
}: DataListRowExpandToggleProps): ReactElement | null {
  const tree = useContext(DataListRowTreeContext)

  if (tree === null) return null

  return (
    <span
      className={cn(
        'pointer-events-none relative z-10 -me-2 flex shrink-0 items-center',
        className,
      )}
      data-depth={tree.depth}
      data-slot="data-list-row-expand"
      style={{ paddingInlineStart: tree.depth * EXPAND_INDENT_PX, ...style }}
      {...props}
    >
      {tree.expandable ? (
        <Button
          aria-expanded={tree.expanded}
          aria-label={tree.label}
          className="pointer-events-auto"
          data-slot="data-list-row-expand-toggle"
          onClick={() => tree.onExpandedChange(!tree.expanded)}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          {tree.expanded ? (
            <CaretDownIcon aria-hidden="true" />
          ) : (
            <CaretRightIcon aria-hidden="true" />
          )}
        </Button>
      ) : (
        <span aria-hidden="true" className="size-8 shrink-0 sm:size-7" />
      )}
    </span>
  )
}

/** Header of a single-line row: title and content side by side. */
export function DataListRowHeader({
  className,
  ...props
}: DataListRowHeaderProps): ReactElement {
  return (
    <header
      className={cn('flex min-w-0 flex-1 items-center gap-2', className)}
      data-slot="data-list-row-header"
      {...props}
    />
  )
}

/** Leading area for an icon or avatar. */
export function DataListRowLeading({
  className,
  ...props
}: DataListRowLeadingProps): ReactElement {
  return (
    <PlainArea
      className={cn('flex shrink-0 items-center gap-1', className)}
      data-slot="data-list-row-leading"
      {...props}
    />
  )
}

/** Main column holding the title and description. Its minimum width gives up the indent of a sub-row, so the fields keep the x of the parent's. */
export function DataListRowBody({
  className,
  style,
  ...props
}: DataListRowBodyProps): ReactElement {
  const depth = useContext(DataListRowTreeContext)?.depth ?? 0

  return (
    <div
      className={cn(
        'flex min-w-[calc(--spacing(80)-var(--data-list-row-indent))] flex-1 flex-col gap-0.5',
        className,
      )}
      data-slot="data-list-row-body"
      style={
        {
          '--data-list-row-indent': `${depth * EXPAND_INDENT_PX}px`,
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  )
}

/** Title of the row, a heading. */
export function DataListRowTitle({
  className,
  ...props
}: DataListRowTitleProps): ReactElement {
  const Heading = useContext(DataListRowHeadingLevelContext) === 2 ? 'h2' : 'h3'

  return (
    <Heading
      className={cn('min-w-0 truncate font-medium text-sm', className)}
      data-slot="data-list-row-title"
      {...props}
    />
  )
}

/** Button stretched over the row that opens it. */
export function DataListRowOpenTrigger({
  className,
  ...props
}: DataListRowOpenTriggerProps): ReactElement {
  return (
    <button
      className={cn(
        'min-w-0 max-w-full truncate text-start outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-ring',
        className,
      )}
      data-slot="data-list-row-open-trigger"
      type="button"
      {...props}
    />
  )
}

/** Secondary text under the title. */
export function DataListRowDescription({
  className,
  ...props
}: DataListRowDescriptionProps): ReactElement {
  return (
    <span
      className={cn(
        'min-w-0 truncate text-muted-foreground text-sm tabular-nums',
        className,
      )}
      data-slot="data-list-row-description"
      {...props}
    />
  )
}

/** Inline content of a single-line row. */
export function DataListRowContent({
  className,
  ...props
}: DataListRowContentProps): ReactElement {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 items-center gap-1 truncate text-muted-foreground text-sm',
        className,
      )}
      data-slot="data-list-row-content"
      {...props}
    />
  )
}

/** Footer of a single-line row. */
export function DataListRowFooter({
  className,
  ...props
}: DataListRowFooterProps): ReactElement {
  return (
    <footer
      className={cn(
        'ms-auto flex shrink-0 items-center gap-2 text-muted-foreground text-sm tabular-nums',
        className,
      )}
      data-slot="data-list-row-footer"
      {...props}
    />
  )
}

/** Trailing area holding fields and the action. */
export function DataListRowTrailing({
  className,
  ...props
}: DataListRowTrailingProps): ReactElement {
  return (
    <div
      className={cn('ms-auto flex shrink-0 items-center gap-2', className)}
      data-slot="data-list-row-trailing"
      {...props}
    />
  )
}

/** A property area of the row; hidden below `lg` unless `always`. */
export function DataListRowField({
  always = false,
  className,
  columnId,
  columns = false,
  style,
  ...props
}: DataListRowFieldProps): ReactElement {
  const columnStyle = useDataListColumnStyle(columnId)

  return (
    <PlainArea
      className={cn(
        'shrink-0 items-center leading-none',
        columns ? 'gap-3' : 'gap-4',
        always ? 'flex' : 'hidden lg:flex',
        columnStyle && 'overflow-hidden',
        className,
      )}
      data-column-id={columnId}
      data-slot="data-list-row-field"
      style={{ ...style, ...columnStyle }}
      {...props}
    />
  )
}

/** Action slot above the open trigger. */
export function DataListRowAction({
  className,
  ...props
}: DataListRowActionProps): ReactElement {
  return (
    <div
      className={cn(
        'relative z-10 -me-1.5 flex shrink-0 items-center gap-1',
        className,
      )}
      data-slot="data-list-row-action"
      {...props}
    />
  )
}
