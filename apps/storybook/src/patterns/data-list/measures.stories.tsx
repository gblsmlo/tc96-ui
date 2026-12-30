import { DataList } from '@tc96/patterns'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  centerYOf,
  gapBetween,
  heightOf,
  startOf,
  textStartOf,
} from '../../test-utils/edges'
import { metaComponent } from '../../test-utils/meta-component'
import { DataListCanvas } from './data-list-fixtures'
import {
  DocumentRow,
  groupedListArgs,
  type ListControls,
  dataListArgs,
  PlaygroundList,
  SubTaskList,
  TasksList,
} from './data-list-harness'

const meta = preview.type<{ args: ListControls }>().meta({
  args: dataListArgs,
  component: metaComponent<ListControls>(DataList),
  decorators: [DataListCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/DataList/Measures',
})

const required = <T,>(node: T | null | undefined, name: string): T => {
  if (!node) throw new Error(`The story did not render ${name}.`)
  return node
}

const rowOf = (element: HTMLElement) =>
  required(
    element.closest<HTMLElement>('[data-slot="data-list-row"]'),
    'the row of the checkbox',
  )

export const GroupCountIsRound = meta.story({
  render: () => <TasksList grouping="status" />,
  play: async ({ canvasElement }) => {
    const count = required(
      canvasElement.querySelector<HTMLElement>(
        '[data-slot="data-list-group-count"]',
      ),
      'a group count',
    )
    const box = count.getBoundingClientRect()

    await expect(box.width).toBeGreaterThan(0)
    await expect(box.width).toBe(box.height)
  },
})

export const LoadingRowKeepsHeight = meta.story({
  render: () => (
    <div className="grid gap-4">
      <DocumentRow loading />
      <DocumentRow />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [loadingView, loadedView] = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="data-list"]'),
    ]
    const rowIn = (view: Element | undefined) =>
      required(view?.querySelector('[data-slot="data-list-row"]'), 'a row')
    await expect(rowIn(loadingView).getBoundingClientRect().height).toBe(
      rowIn(loadedView).getBoundingClientRect().height,
    )
  },
})

export const CheckboxSitsSixteenPixelsBeforeTheIcon = meta.story({
  render: () => <PlaygroundList {...groupedListArgs} selection="checkbox" />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Selecionar Implementar onboarding',
    })
    const icon = rowOf(checkbox).querySelector('[data-slot="icon-frame"]')
    if (!icon) throw new Error('The row did not render its icon.')

    await expect(
      Math.round(
        icon.getBoundingClientRect().left -
          checkbox.getBoundingClientRect().right,
      ),
    ).toBe(16)
  },
})

export const RowsAreTwoPixelsApart = meta.story({
  render: () => <PlaygroundList {...groupedListArgs} />,
  play: async ({ canvasElement }) => {
    const [first, second] = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="data-list-group-items"] [data-slot="data-list-row"]',
    )
    if (!first || !second)
      throw new Error('The first group did not render two rows.')

    await expect(
      Math.round(
        second.getBoundingClientRect().top -
          first.getBoundingClientRect().bottom,
      ),
    ).toBe(2)
  },
})

export const HeaderLinesUpWithTheTitleAfterTheToggle = meta.story({
  render: () => <SubTaskList header />,
  play: async ({ canvasElement }) => {
    const label = required(
      canvasElement.querySelector('[data-slot="data-list-header-cell"]'),
      'header cell',
    )
    const title = required(
      canvasElement.querySelector('[data-slot="data-list-row-title"]'),
      'row title',
    )

    await expect(
      gapBetween(textStartOf(label), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
  },
})

export const SubRowFieldsLineUpWithTheParentInANarrowList = meta.story({
  render: () => (
    <div className="w-80">
      <SubTaskList defaultExpandedIds={['t1']} header />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const fieldOf = (depth: number) =>
      required(
        canvasElement.querySelector(
          `[data-slot="data-list-row"][data-depth="${depth}"] [data-slot="data-list-row-field"]`,
        ),
        `the field at depth ${depth}`,
      )

    await expect(
      gapBetween(startOf(fieldOf(0)), startOf(fieldOf(1))),
    ).toBeLessThanOrEqual(1)
  },
})

export const HeaderAndGroupLineUpWithTheRows = meta.story({
  render: () => <PlaygroundList {...groupedListArgs} header selection="icon" />,
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector<HTMLElement>(
      '[data-slot="data-list-header-row"]',
    )
    const group = canvasElement.querySelector<HTMLElement>(
      '[data-slot="data-list-group-header"]',
    )
    const row = canvasElement.querySelector<HTMLElement>(
      '[data-slot="data-list-group-items"] [data-slot="data-list-row"]',
    )
    const title = row?.querySelector('[data-slot="data-list-row-title"]')
    const field = row?.querySelector('[data-slot="data-list-row-field"]')
    const groupIcon = group?.querySelector('[data-slot="data-list-group-icon"]')
    if (!(header && group && row && title && field && groupIcon))
      throw new Error('The list did not render its header, group and row.')
    const [titleHeader, statusHeader] = [
      ...header.querySelectorAll('[data-slot="data-list-header-cell"]'),
    ]
    const status = field.firstElementChild
    if (!(titleHeader && statusHeader && status))
      throw new Error('The header cells or the status field are missing.')

    await expect(heightOf(group)).toBe(40)
    await expect(
      gapBetween(textStartOf(titleHeader), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(textStartOf(statusHeader), startOf(status)),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(startOf(groupIcon), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
    for (const surface of field.querySelectorAll(
      '[data-slot="property-surface"]',
    )) {
      await expect(
        gapBetween(centerYOf(surface), centerYOf(row)),
      ).toBeLessThanOrEqual(1)
    }
  },
})
