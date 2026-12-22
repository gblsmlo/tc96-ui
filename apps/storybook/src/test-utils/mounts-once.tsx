import type { StoryContext } from '@storybook/react-vite'
import { type ComponentType, type ReactNode, useEffect, useState } from 'react'
import { expect, waitFor, within } from 'storybook/test'

const collectionSelector =
  '[data-slot="data-collection"], [data-slot="collection-content"]'
const busySelector = 'output[aria-busy="true"]'

const layoutHeaderSelector = {
  gallery: undefined,
  kanban: '[data-slot="kanban-column"]',
  list: '[data-slot="list-view-header"]',
  table: 'thead',
} as const

const layoutColumnSelector = {
  gallery: undefined,
  kanban: '[data-slot="kanban-column"]',
  list: '[data-slot="list-view-header-cell"], [data-slot="list-view-header-select"]',
  table: 'thead th',
} as const

export type MountsOnceMode = keyof typeof layoutHeaderSelector

const columnSpansOf = (root: ParentNode, selector: string | undefined) =>
  selector
    ? [...root.querySelectorAll<HTMLElement>(selector)].map((node) => {
        const { width, x } = node.getBoundingClientRect()
        return { width: Math.round(width), x: Math.round(x) }
      })
    : []

interface ArrivalHostProps {
  children: (arrived: boolean) => ReactNode
}

let deliverData: () => void = () => undefined

/** Renders its children with `arrived` false, then true when the play delivers the data. */
export function ArrivalHost({ children }: Readonly<ArrivalHostProps>) {
  const [arrived, setArrived] = useState(false)
  useEffect(() => {
    deliverData = () => setArrived(true)
    return () => {
      deliverData = () => undefined
    }
  }, [])
  return <>{children(arrived)}</>
}

export interface ExpectMountsOnceOptions {
  /** Text of a record that shows only once the data arrived. */
  recordText: string
  /** Whether the block has a footer (pagination) that must stay mounted. */
  footer?: boolean
  /** Whether the layout draws a header (a table head, a list header, Kanban columns) that must stay mounted. Defaults to true except for the list and the gallery. */
  header?: boolean
  /** The layout the block draws. */
  mode: MountsOnceMode
}

const nodeOf = (root: ParentNode, selector: string | undefined) =>
  selector ? root.querySelector(selector) : null

/** LOAD-R7: while pending the collection, its layout header and its footer are on screen with skeleton rows; when the data arrives, only the rows change, every one of those nodes is the same DOM node, and each header cell or Kanban column keeps its x and its width. */
export async function expectMountsOnce(
  canvasElement: HTMLElement,
  {
    footer = false,
    header: hasHeader,
    mode,
    recordText,
  }: ExpectMountsOnceOptions,
) {
  const collection = await waitFor(() => {
    const node = canvasElement.querySelector<HTMLElement>(collectionSelector)
    if (!node) throw new Error('The collection is not on screen while loading')
    return node
  })
  const headerSelector =
    (hasHeader ?? (mode !== 'list' && mode !== 'gallery'))
      ? layoutHeaderSelector[mode === 'gallery' ? 'list' : mode]
      : undefined
  await waitFor(() =>
    expect(
      collection.querySelector('[data-slot="collection-layout-fallback"]'),
    ).toBeNull(),
  )
  const header = await waitFor(() => {
    const node = nodeOf(collection, headerSelector)
    if (headerSelector && !node)
      throw new Error('The layout header is not on screen while loading')
    return node
  })
  const footerNode = footer
    ? await waitFor(() => {
        const node = canvasElement.querySelector(
          '[data-slot="collection-pagination"]',
        )
        if (!node) throw new Error('The footer is not on screen while loading')
        return node
      })
    : null
  const frame = canvasElement.querySelector('[data-slot="collection"]')

  await waitFor(() =>
    expect(collection.querySelectorAll(busySelector).length).toBeGreaterThan(0),
  )
  await expect(within(collection).queryByText(recordText)).toBeNull()
  await expect(
    canvasElement.querySelector('[data-slot="data-collection-skeleton"]'),
  ).toBeNull()
  if (footerNode)
    await expect(
      footerNode.querySelectorAll('button:not(:disabled)'),
    ).toHaveLength(0)
  const columnSpans = columnSpansOf(collection, layoutColumnSelector[mode])

  deliverData()

  await waitFor(() =>
    expect(within(collection).getAllByText(recordText).length).toBeGreaterThan(
      0,
    ),
  )
  await waitFor(() =>
    expect(collection.querySelectorAll(busySelector)).toHaveLength(0),
  )
  await expect(canvasElement.querySelector(collectionSelector)).toBe(collection)
  await expect(canvasElement.querySelector('[data-slot="collection"]')).toBe(
    frame,
  )
  if (headerSelector)
    await expect(nodeOf(collection, headerSelector)).toBe(header)
  await expect(columnSpansOf(collection, layoutColumnSelector[mode])).toEqual(
    columnSpans,
  )
  if (footerNode)
    await expect(
      canvasElement.querySelector('[data-slot="collection-pagination"]'),
    ).toBe(footerNode)
}

interface MountsOnceOptions extends ExpectMountsOnceOptions {
  /** The block to mount when it is not the `component` of the meta. */
  block?: unknown
}

/** A story that mounts the block with `loading` props laid over its args, then, when the play delivers the data, with the args alone. */
export const mountsOnce = (
  loading: Readonly<Record<string, unknown>>,
  { block, ...options }: MountsOnceOptions,
) => ({
  play: ({ canvasElement }: { canvasElement: HTMLElement }) =>
    expectMountsOnce(canvasElement, options),
  render: (args: object, { component }: StoryContext) => {
    const Block = (block ?? component) as ComponentType<Record<string, unknown>>
    return (
      <ArrivalHost>
        {(arrived) => <Block {...args} {...(arrived ? {} : loading)} />}
      </ArrivalHost>
    )
  },
  tags: ['!dev', '!autodocs'],
})
