import {
  Collection,
  CollectionToolbar,
  ViewSettings,
  ViewSettingsSection,
  useDataTable,
} from '@tc96/patterns'
import { CollectionLayoutFallback } from '@tc96/patterns/collection/composition/collection-layout-fallback'
import { CollectionProvider } from '@tc96/patterns/collection/store/collection-provider'
import { MenuItem } from '@tc96/primitives/menu'
import { expect, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from './fixtures/collection-texts.ts'
import { modesOf } from './collection-harness/filters'
import { Frame } from './collection-harness/outlet'
import { PinnedDocuments } from './collection-harness/pinned-documents'

const only = (root: HTMLElement, slot: string) => {
  const found = root.querySelector<HTMLElement>(`[data-slot="${slot}"]`)
  if (!found) throw new Error(`Missing [data-slot="${slot}"]`)
  return found
}

const bottomOf = (element: Element) =>
  Math.round(element.getBoundingClientRect().bottom)

const widthOf = (element: Element) =>
  Math.round(element.getBoundingClientRect().width)

const topOf = (element: Element) =>
  Math.round(element.getBoundingClientRect().top)

const meta = preview.meta({
  component: metaComponent<object>(Collection),
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Collection/Measures',
})

export const FillKeepsTheFooterInViewAndScrollsTheBody = meta.story({
  render: () => <Frame height="fill" lines={30} />,
  play: async ({ canvas, canvasElement }) => {
    const body = canvas.getByRole('region', { name: 'Tarefas' })
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight)
    await expect(bottomOf(only(canvasElement, 'collection-footer'))).toBe(
      bottomOf(only(canvasElement, 'collection')),
    )
  },
})

export const ContentPutsTheFooterRightUnderTheRecords = meta.story({
  render: () => <Frame />,
  play: async ({ canvas, canvasElement }) => {
    const footer = only(canvasElement, 'collection-footer')
    await expect(bottomOf(footer)).toBeLessThan(
      bottomOf(only(canvasElement, 'collection')) - 64,
    )
    await expect(
      topOf(footer) - bottomOf(canvas.getByText('Registro 1')),
    ).toBeLessThan(24)
  },
})

export const OverlayFloatsTwelvePixelsAboveTheFooter = meta.story({
  render: () => <Frame />,
  play: async ({ canvasElement }) => {
    const footer = only(canvasElement, 'collection-footer')
    const overlay = only(canvasElement, 'collection-overlay')
    await expect(widthOf(overlay)).toBe(widthOf(footer))
    await expect(topOf(footer) - bottomOf(overlay)).toBe(12)
  },
})

export const StickyRecordsStayUnderTheHeader = meta.story({
  render: () => <PinnedDocuments />,
  play: async ({ canvasElement }) => {
    await waitFor(() => only(canvasElement, 'data-table-sticky-rows'))
    const sticky = only(canvasElement, 'data-table-sticky-rows')
    const viewport = only(canvasElement, 'data-table-viewport')
    viewport.scrollTop = viewport.scrollHeight
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0))
    await waitFor(() =>
      expect(topOf(sticky)).toBe(bottomOf(only(canvasElement, 'table-header'))),
    )
    await expect(topOf(sticky)).toBe(
      bottomOf(only(canvasElement, 'table-header')),
    )
  },
})

const popups = [
  { label: 'Três layouts', layouts: 3, rem: 20 },
  { label: 'Quatro layouts', layouts: 4, rem: 24 },
]

export const SettingsWidenForTheFourthLayout = meta.story({
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={popups.map(({ label, layouts }) => (
        <ViewSettings
          {...viewSettingsPtBr}
          key={label}
          label={label}
          mode="mode-1"
          modes={modesOf(layouts)}
        >
          <ViewSettingsSection label="Seção">
            <MenuItem>Item</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      ))}
    />
  ),
  play: async ({ canvas }) => {
    const root = Number.parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    )
    for (const { label, rem } of popups) {
      await userEvent.click(canvas.getByRole('button', { name: label }))
      const menu = await screen.findByRole('menu')
      await expect(menu.offsetWidth).toBe(rem * root)
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    }
  },
})

const wideColumns = ['Nome', 'Responsável', 'Situação'].map((header) => ({
  accessorKey: header,
  header,
  size: 320,
}))

function WideTableFallback() {
  const { table } = useDataTable({ columns: wideColumns, data: [] })
  return (
    <CollectionProvider
      collection={{
        getKey: String,
        getLabel: String,
        groupings: [],
        records: [],
      }}
      defaultPreferences={{ groupBy: null, layout: 'datatable' }}
    >
      <CollectionLayoutFallback datatable={{ table }} />
    </CollectionProvider>
  )
}

export const WideTableScrollsByKeyboardWhileItLoads = meta.story({
  render: () => (
    <div className="flex h-80 w-96 flex-col">
      <WideTableFallback />
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    const table = canvas.getByRole('table')
    await userEvent.tab()
    const region = document.activeElement
    await expect(canvasElement).toContainElement(region as HTMLElement)
    await expect(region).toContainElement(table)
    await expect(region?.scrollWidth).toBeGreaterThan(region?.clientWidth ?? 0)
  },
})
