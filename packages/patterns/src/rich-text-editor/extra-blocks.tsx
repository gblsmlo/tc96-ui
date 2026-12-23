'use client'

import { HorizontalRulePlugin } from '@platejs/basic-nodes/react'
import { DatePlugin } from '@platejs/date/react'
import { unwrapList } from '@platejs/list-classic'
import { insertTable } from '@platejs/table'
import {
  TableCellHeaderPlugin,
  TableCellPlugin,
  TablePlugin,
  TableRowPlugin,
} from '@platejs/table/react'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  defaultDateLocale,
  formatDate,
  parseDayOrInstant,
} from '@tc96/core/helpers/date'
import { cn } from '@tc96/utils'
import type { Path, SlateEditor } from 'platejs'
import {
  createPlatePlugin,
  PlateElement,
  type PlateElementProps,
  useEditorRef,
  useReadOnly,
} from 'platejs/react'
import type { Context, ReactElement, RefObject } from 'react'
import { createContext, useContext, useRef } from 'react'
import { MIN_TABLE_COLUMN_WIDTH, setTableColumnWidth } from './table-actions'

/** Blocks reachable from the `/` menu and `RichTextExtraBlockButton`, besides the core blocks. */
export const RICH_TEXT_EXTRA_BLOCKS = [
  'todo',
  'callout',
  'code',
  'hr',
  'date',
  'table',
  'image',
] as const

/** One of the blocks in `RICH_TEXT_EXTRA_BLOCKS`. */
export type RichTextExtraBlock = (typeof RICH_TEXT_EXTRA_BLOCKS)[number]

export const RICH_TEXT_EXTRA_ELEMENTS = [
  'action_item',
  'callout',
  'code_block',
  'hr',
  'date',
  'table',
  'tr',
  'td',
  'th',
  'img',
] as const

const extraType = {
  callout: 'callout',
  code: 'code_block',
  date: 'date',
  hr: 'hr',
  image: 'img',
  table: 'table',
  todo: 'action_item',
} as const satisfies Record<
  RichTextExtraBlock,
  (typeof RICH_TEXT_EXTRA_ELEMENTS)[number]
>

/** Inserts the extra block at the selection, or removes it when the selection is already inside one. */
export function applyExtraBlock(
  editor: SlateEditor,
  block: RichTextExtraBlock,
): void {
  const type = extraType[block]
  if (block === 'date') {
    editor.tf.insertNodes(
      {
        children: [{ text: '' }],
        date: new Date().toISOString().slice(0, 10),
        type,
      },
      { select: true },
    )
    editor.tf.insertText(' ')
    return
  }
  if (block === 'image') return
  if (block === 'table') {
    insertTable(editor, { colCount: 3, rowCount: 3 })
    return
  }
  if (editor.api.some({ match: { type: 'li' } })) unwrapList(editor)
  if (block === 'hr') {
    editor.tf.insertNodes({ children: [{ text: '' }], type }, { select: false })
    editor.tf.insertNodes(editor.api.create.block(), { select: true })
    return
  }
  const active = editor.api.some({ match: { type } })
  editor.tf.setNodes(
    active
      ? { type: 'p' }
      : { type, ...(block === 'todo' ? { checked: false } : {}) },
  )
}

/** Texts of the controls drawn inside the content. */
export interface RichTextContentLabels {
  /** Accessible name of the handle that resizes a table column. */
  resizeColumn: string
  /** Accessible name of the checkbox of a to-do. */
  todo: string
}

export const defaultContentLabels: RichTextContentLabels = {
  resizeColumn: 'Resize column',
  todo: 'Completed',
}

/** The locale of the date block and the texts of the content controls, provided by `RichTextEditor`. */
export const RichTextContentContext: Context<{
  labels: RichTextContentLabels
  locale: string
}> = createContext({ labels: defaultContentLabels, locale: defaultDateLocale })

function TodoElement(props: PlateElementProps): ReactElement {
  const { editor, element, path } = props
  const { labels } = useContext(RichTextContentContext)
  const checked = element.checked === true
  return (
    <PlateElement {...props} as="div" className="my-1 flex items-start gap-2">
      <span className="mt-1 flex shrink-0 select-none" contentEditable={false}>
        <Checkbox
          aria-label={labels.todo}
          checked={checked}
          onCheckedChange={(next) =>
            editor.tf.setNodes({ checked: next === true }, { at: path })
          }
        />
      </span>
      <span
        className={cn(
          'min-w-0 flex-1',
          checked && 'text-muted-foreground line-through',
        )}
      >
        {props.children}
      </span>
    </PlateElement>
  )
}

function CalloutElement(props: PlateElementProps): ReactElement {
  return (
    <PlateElement
      {...props}
      as="div"
      className="my-2 flex gap-3 rounded-lg border border-border/80 bg-muted/48 p-3"
    >
      <span
        aria-hidden="true"
        className="select-none leading-6"
        contentEditable={false}
      >
        {String(props.element.icon ?? '💡')}
      </span>
      <div className="min-w-0 flex-1">{props.children}</div>
    </PlateElement>
  )
}

function CodeBlockElement(props: PlateElementProps): ReactElement {
  return (
    <PlateElement
      {...props}
      as="pre"
      className="my-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-muted p-3 font-mono text-sm"
    />
  )
}

function HrElement(props: PlateElementProps): ReactElement {
  return (
    <PlateElement {...props} as="div" className="my-3">
      <div contentEditable={false}>
        <hr className="border-border" />
      </div>
      {props.children}
    </PlateElement>
  )
}

function DateElement(props: PlateElementProps): ReactElement {
  const { locale } = useContext(RichTextContentContext)
  const iso = String(props.element.date ?? '')
  const parsed = parseDayOrInstant(iso)
  const label = parsed ? formatDate(parsed, 'date', { locale }) : iso
  return (
    <PlateElement
      {...props}
      as="span"
      attributes={{ ...props.attributes, contentEditable: false }}
      className="rounded-sm bg-muted px-1 text-sm"
    >
      <time dateTime={iso}>{label}</time>
      {props.children}
    </PlateElement>
  )
}

function ImageElement(props: PlateElementProps): ReactElement {
  const url = String(props.element.url ?? '')
  const alt = String(props.element.alt ?? '')
  return (
    <PlateElement {...props} as="div" className="my-3">
      <figure contentEditable={false}>
        <img
          alt={alt}
          className="max-h-96 max-w-full rounded-lg border border-border/80"
          src={url}
        />
      </figure>
      {props.children}
    </PlateElement>
  )
}

function TableElement(props: PlateElementProps): ReactElement {
  const colSizes = props.element.colSizes as number[] | undefined
  return (
    <PlateElement {...props} as="div" className="my-2 overflow-x-auto">
      <table
        className="w-full table-fixed border-collapse"
        style={
          colSizes
            ? { minWidth: colSizes.reduce((sum, size) => sum + size, 0) }
            : undefined
        }
      >
        {colSizes ? (
          <colgroup>
            {colSizes.map((size, index) => (
              // oxlint-disable-next-line react/no-array-index-key -- columns have no identity beyond their position
              <col key={index} style={{ width: size }} />
            ))}
          </colgroup>
        ) : null}
        <tbody>{props.children}</tbody>
      </table>
    </PlateElement>
  )
}

function ColumnResizeHandle({
  cell,
  path,
}: Readonly<{
  cell: RefObject<HTMLElement | null>
  path: Path
}>): ReactElement | null {
  const editor = useEditorRef()
  const { labels } = useContext(RichTextContentContext)
  const readOnly = useReadOnly()
  if (readOnly) return null
  const colIndex = path.at(-1) ?? 0
  const resizeTo = (width: number) =>
    setTableColumnWidth(editor, path, colIndex, width)
  const current = () => cell.current?.getBoundingClientRect().width ?? 0
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a focusable separator is the WAI-ARIA window splitter, an hr cannot take focus or a value
    <div
      aria-label={labels.resizeColumn}
      aria-orientation="vertical"
      aria-valuemin={MIN_TABLE_COLUMN_WIDTH}
      aria-valuenow={Math.round(current())}
      className="absolute inset-y-0 -end-1 z-10 flex w-2 cursor-col-resize touch-none justify-center opacity-0 hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
      contentEditable={false}
      data-slot="table-column-resize"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        event.stopPropagation()
        resizeTo(current() + (event.key === 'ArrowRight' ? 16 : -16))
      }}
      onPointerDown={(event) => {
        event.preventDefault()
        event.stopPropagation()
        const startX = event.clientX
        const startWidth = current()
        const move = (next: PointerEvent) =>
          resizeTo(startWidth + next.clientX - startX)
        const stop = () => {
          document.removeEventListener('pointermove', move)
          document.removeEventListener('pointerup', stop)
        }
        document.addEventListener('pointermove', move)
        document.addEventListener('pointerup', stop)
      }}
      role="separator"
      tabIndex={0}
    >
      <span className="w-0.5 bg-primary" />
    </div>
  )
}

function TableRowElement(props: PlateElementProps): ReactElement {
  return <PlateElement {...props} as="tr" />
}

function TableCellElement(props: PlateElementProps): ReactElement {
  const cell = useRef<HTMLElement | null>(null)
  return (
    <PlateElement
      {...props}
      as="td"
      className="relative min-w-12 border border-border/80 p-2 align-top"
      ref={cell}
    >
      {props.children}
      <ColumnResizeHandle cell={cell} path={props.path} />
    </PlateElement>
  )
}

function TableHeaderCellElement(props: PlateElementProps): ReactElement {
  const cell = useRef<HTMLElement | null>(null)
  return (
    <PlateElement
      {...props}
      as="th"
      className="relative min-w-12 border border-border/80 bg-muted/48 p-2 text-start align-top font-medium"
      ref={cell}
    >
      {props.children}
      <ColumnResizeHandle cell={cell} path={props.path} />
    </PlateElement>
  )
}

const resetOnEmpty = {
  break: { empty: 'reset' },
  delete: { start: 'reset' },
} as const

export const extraBlockPlugins = [
  createPlatePlugin({
    key: 'img',
    node: { component: ImageElement, isElement: true, isVoid: true },
  }),
  createPlatePlugin({
    key: 'action_item',
    node: { component: TodoElement, isElement: true },
    rules: resetOnEmpty,
  }),
  createPlatePlugin({
    key: 'callout',
    node: { component: CalloutElement, isElement: true },
    rules: resetOnEmpty,
  }),
  createPlatePlugin({
    key: 'code_block',
    node: { component: CodeBlockElement, isElement: true },
    rules: {
      break: { default: 'lineBreak', empty: 'reset' },
      delete: { start: 'reset' },
    },
  }),
  HorizontalRulePlugin.withComponent(HrElement),
  DatePlugin.withComponent(DateElement),
  TablePlugin.configure({ options: { disableMerge: true } }).withComponent(
    TableElement,
  ),
  TableRowPlugin.withComponent(TableRowElement),
  TableCellPlugin.withComponent(TableCellElement),
  TableCellHeaderPlugin.withComponent(TableHeaderCellElement),
]

/** An image chosen by the consumer's picker. */
export interface RichTextImage {
  /** Alternative text; defaults to an empty string. */
  alt?: string
  /** Image address stored in the document. */
  url: string
}

/** Inserts an image block at the selection and selects it. */
export function insertImage(editor: SlateEditor, image: RichTextImage): void {
  editor.tf.insertNodes(
    {
      alt: image.alt ?? '',
      children: [{ text: '' }],
      type: extraType.image,
      url: image.url,
    },
    { select: true },
  )
}
