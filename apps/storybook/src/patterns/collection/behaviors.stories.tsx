import {
  Collection,
  CollectionSearchField,
  CollectionToolbar,
  initialCollectionState,
} from '@tc96/patterns'
import { CollectionProvider } from '@tc96/patterns/collection/store/collection-provider'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import {
  expect,
  fn,
  screen,
  userEvent,
  waitFor,
  within,
  type Mock,
} from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import preview from '../../../.storybook/preview'
import { sleep } from '../../test-utils/sleep'
import {
  collectionSearchFieldPtBr,
  collectionToolbarPtBr,
} from './fixtures/collection-texts.ts'
import { CollectionCanvas } from './collection-fixtures'
import {
  boardParts,
  boardView,
  entries,
  entriesView,
  entryCatalogs,
  groupedEntries,
  layoutsParts,
  layoutsView,
  savedEntryViews,
} from './collection-harness/entries-view'
import {
  Accounts,
  accountsView,
  formatMoney,
  regions,
} from './collection-harness/accounts'
import { initialDocuments } from './fixtures/documents'
import { Default } from './collection.stories'
import {
  DeadlineSortSubmenu,
  ExternalSearchValue,
  FilterSubmenu,
  PhaseFilterSubmenu,
} from './collection-harness/filters'
import {
  ControlledEntries,
  EditableSavedViews,
  Inbox,
  MovingBoard,
  ReschedulingCalendar,
  createMenuParts,
  createMenuView,
  createdView,
  dayStart,
  decemberDay,
  layoutsProps,
  ownerSortParts,
  ownerSortView,
  paged,
  plainCreateParts,
  plainCreateView,
  renamedLabel,
  scopedParts,
  scopedView,
  titledView,
} from './collection-harness/inbox'
import {
  LibraryPage,
  UncontrolledLibraryPage,
  authorsView,
  booksView,
} from './collection-harness/library'
import { Members, membersView } from './collection-harness/members'
import {
  Board,
  BoardWithColumnSettings,
  LayoutButtons,
  Outlet,
  PreferencesReadout,
  SwitchableOutlet,
  firstItem,
  groupedCollection,
} from './collection-harness/outlet'
import { OwnerBoard } from './collection-harness/owner-board'
import { PinnedDocuments } from './collection-harness/pinned-documents'
import {
  Products,
  negativeStock,
  productRows,
  productsView,
} from './collection-harness/products'
import {
  RoutingRules,
  initialRules,
  rulesView,
} from './collection-harness/routing-rules'
import {
  SortableCampaigns,
  campaignsView,
} from './collection-harness/sortable-campaigns'
import { SubRecordTasks } from './collection-harness/sub-record-tasks'
import { tasksView } from './fixtures/sub-record-tasks'

type BehaviorArgs = Record<
  | 'onAction'
  | 'onCommit'
  | 'onPreferencesChange'
  | 'onRecordChange'
  | 'onRecordMove'
  | 'onRowOpen'
  | 'onScreenChange'
  | 'onStateChange'
  | 'onValueChange',
  Mock
>

const meta = preview.type<{ args: BehaviorArgs }>().meta({
  args: {
    onAction: fn(),
    onCommit: fn(),
    onPreferencesChange: fn(),
    onRecordChange: fn(() => true),
    onRecordMove: fn(() => true),
    onRowOpen: fn(),
    onScreenChange: fn(),
    onStateChange: fn(),
    onValueChange: fn(),
  },
  component: metaComponent<BehaviorArgs>(Collection),
  decorators: [CollectionCanvas],
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/Behaviors',
})

const vocabulary = ptBRVocabularyLabels

const clearReports = (args: BehaviorArgs) => {
  for (const report of Object.values(args)) report.mockClear()
}

const startsWith = (text = '') =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openDisplay = async (container: HTMLElement) => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(vocabulary.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const chooseGrouping = async (container: HTMLElement, grouping: string) => {
  await chooseInDisplay(container, vocabulary.viewSettings.groupBy, grouping)
  await closeMenus()
}

const layoutSlots: readonly (readonly [string, string])[] = [
  ['Tabela', 'data-table'],
  ['Lista', 'data-list'],
  ['Planilha', 'data-grid'],
  ['Galeria', 'gallery-view'],
  ['Kanban', 'kanban-view'],
  ['Calendário', 'calendar-view'],
  ['Tabela', 'data-table'],
]

const column = (canvasElement: HTMLElement, name: string) =>
  within(
    within(canvasElement).getByRole('region', {
      name: new RegExp(`^${name}`),
    }),
  )

const searchbox = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('searchbox', { name: 'Buscar contatos' })

const openTypeSubmenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Tipo' }))
}

const openPhaseSubmenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Fase' }))
}

const checkedSorts = (submenu: HTMLElement) =>
  within(submenu)
    .getAllByRole('menuitemradio')
    .filter((item) => item.getAttribute('aria-checked') === 'true')
    .map((item) => item.textContent)

const columnHeaders = (container: HTMLElement) =>
  within(within(container).getByRole('table'))
    .getAllByRole('columnheader')
    .map((header) => header.textContent)

const rulesTable = (container: HTMLElement) =>
  within(container).getByRole('table', { name: rulesView.texts.title })

const reorderHandleName = (name: string) =>
  vocabulary.collection.reorderHandle.replace('{label}', name)

const ruleNames = (container: HTMLElement) =>
  within(rulesTable(container))
    .getAllByRole('row')
    .slice(1)
    .map(
      (row) =>
        initialRules.find((rule) => row.textContent?.includes(rule.name))?.name,
    )

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

const firstReorderHandle = async (container: HTMLElement) => {
  const handleNow = () =>
    within(rulesTable(container)).getByRole('button', {
      name: reorderHandleName('Clientes enterprise'),
    })
  await waitFor(() => expect(handleNow()).toBeEnabled())
  return handleNow()
}

const productsGrid = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('grid', {
      name: productsView.texts.title,
    }),
  )

const stockCell = (grid: HTMLElement, id: string) => {
  const name = productRows.find((product) => product.id === id)?.name ?? id
  const cell = within(grid)
    .getAllByRole('row')
    .find((row) => within(row).queryByText(name) !== null)
    ?.querySelector<HTMLElement>('[data-column-id="stock"]')
  if (!cell) throw new globalThis.Error(`The grid has no stock cell for ${id}.`)
  return cell
}

const editStock = async (grid: HTMLElement, id: string, text: string) => {
  const cell = within(stockCell(grid, id))
  await userEvent.click(
    cell.getByRole('button', {
      name: startsWith(productsView.labels.columns.stock),
    }),
  )
  const input = cell.getByRole('textbox', {
    name: productsView.labels.columns.stock,
  })
  await userEvent.clear(input)
  await userEvent.type(input, text)
  return input
}

const membersTable = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: membersView.texts.title,
    }),
  )

const recordRows = (table: HTMLElement) =>
  within(table).getAllByRole('row').slice(1)

const choosePageSize = async (container: HTMLElement, size: number) => {
  await userEvent.click(
    within(container).getByRole('combobox', {
      name: vocabulary.collection.pageSize,
    }),
  )
  await userEvent.click(
    await screen.findByRole('option', { name: String(size) }),
  )
}

const groupRow = (container: HTMLElement, label: string) =>
  waitFor(() => {
    const row = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-slot="data-table-group-row"], [data-slot="data-grid-group-row"]',
      ),
    ).find((candidate) => candidate.textContent?.includes(label))
    if (row === undefined) throw new Error(`no group row for ${label}`)
    return row
  })

const groupCell = (row: HTMLElement, column: string) => {
  const cell = row.querySelector<HTMLElement>(`[data-column-id="${column}"]`)
  if (cell === null) throw new Error(`no group cell for ${column}`)
  return cell
}

const shownMoney = (value: number) =>
  formatMoney('pt-BR', value).replace(/\s/g, ' ')

const [{ label: south }] = regions

const fill = (template: string, values: Record<string, number | string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))

const titleOf = (id: string) => {
  const entry = entries.find((candidate) => candidate.id === id)
  if (!entry) throw new globalThis.Error(`The fixture has no entry ${id}.`)
  return entry.title
}

const areaLabelOf = (id: string) => {
  const area = entryCatalogs.areas.find((candidate) => candidate.id === id)
  if (!area) throw new globalThis.Error(`The fixture has no area ${id}.`)
  return area.label
}

const selectBox = (container: HTMLElement, id: string) =>
  within(container).getByRole('checkbox', {
    name: startsWith(
      fill(vocabulary.collection.selectRecord, {
        label: titleOf(id),
      }),
    ),
  })

const chooseInDisplay = async (
  container: HTMLElement,
  item: string,
  option: string,
  role: 'menuitemcheckbox' | 'menuitemradio' = 'menuitemradio',
) => {
  const menu = await openDisplay(container)
  await userEvent.click(menu.getByRole('menuitem', { name: startsWith(item) }))
  await userEvent.click(
    await screen.findByRole(role, { name: startsWith(option) }),
  )
}

const openViews = async (container: HTMLElement, current: string) => {
  await userEvent.click(
    within(container).getByRole('button', { name: startsWith(current) }),
  )
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return within(dialog)
}

const expectViewsClosed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const tableRows = (container: HTMLElement) =>
  Array.from(within(container).getByRole('table').querySelectorAll('tbody tr'))

const openViewOptions = async (
  views: Awaited<ReturnType<typeof openViews>>,
  savedView: string,
) => {
  await userEvent.click(
    views.getByRole('button', {
      name: fill(vocabulary.viewSwitcher.options, { label: savedView }),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const updatePrefix = startsWith(
  vocabulary.viewSwitcher.update.split('{label}')[0],
)

const rowMenu = (container: HTMLElement, id: string) =>
  within(container).queryByRole('button', {
    name: fill(vocabulary.collection.recordActions, {
      label: titleOf(id),
    }),
  })

const footerOf = (container: HTMLElement) => {
  const footer = container.querySelector<HTMLElement>(
    '[data-slot="collection-pagination"]',
  )
  if (!footer)
    throw new globalThis.Error('The collection has no pagination footer.')
  return within(footer)
}

const selectionBar = (container: HTMLElement) =>
  within(container).queryByRole('toolbar', {
    name: vocabulary.collection.selectionActions,
  })

const expectRange = (
  container: HTMLElement,
  range: { first: number; last: number },
) =>
  expect(
    footerOf(container).getByText(
      fill(vocabulary.collection.pageRange, { ...range, total: 24 }),
    ),
  ).toBeVisible()

const nextPage = (container: HTMLElement) =>
  within(
    footerOf(container).getByRole('navigation', {
      name: vocabulary.collection.pagination,
    }),
  ).getByRole('button', { name: vocabulary.collection.nextPage })

type DrawnLayout = 'calendar' | 'datatable' | 'gallery' | 'kanban' | 'list'

const chooseLayout = async (container: HTMLElement, layout: DrawnLayout) => {
  const menu = await openDisplay(container)
  await userEvent.click(
    menu.getByRole('menuitemradio', { name: vocabulary.viewLayout[layout] }),
  )
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const listRows = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>('[data-slot="data-list-row"]'),
  )

const galleryCards = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>(
      '[data-slot="gallery-view"] article',
    ),
  )

const recordOf = (records: readonly HTMLElement[], id: string) => {
  const found = records.find((record) =>
    record.textContent?.includes(titleOf(id)),
  )
  if (!found) throw new globalThis.Error(`No record shows entry ${id}.`)
  return found
}

const keptState = {
  filters: { read: 'unread' },
  page: 2,
  selectedIds: ['e1'],
  sort: { direction: 'asc', id: 'oldest' },
} as const

const expectLayoutChange = async (args: BehaviorArgs, layout: DrawnLayout) => {
  await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  await expect(args.onStateChange).toHaveBeenCalledWith(
    expect.objectContaining({ ...keptState, layout }),
    { layout, type: 'layout' },
  )
  await expect(args.onAction).not.toHaveBeenCalled()
}

const regionOf = (container: HTMLElement, name: string) =>
  within(within(container).getByRole('region', { name }))

const dragHandleName = (id: string) => `Mover ${titleOf(id)}`

const dragOverlay = () => document.querySelector('[data-dnd-overlay]')

const listGroupLabels = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>('[data-slot="data-list-group"]'),
  ).map(
    (group) =>
      document.getElementById(group.getAttribute('aria-labelledby') ?? '')
        ?.textContent,
  )

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)))

const center = (element: Element) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  return { clientX: left + width / 2, clientY: top + height / 2 }
}

async function dragWithPointer(from: Element, to: Element) {
  const pointer = {
    bubbles: true,
    button: 0,
    buttons: 1,
    cancelable: true,
    composed: true,
    isPrimary: true,
    pointerId: 1,
    pointerType: 'mouse',
  }
  const start = center(from)
  const end = center(to)
  const steps = 12

  from.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, ...start }))
  for (let step = 1; step <= steps; step += 1) {
    document.dispatchEvent(
      new PointerEvent('pointermove', {
        ...pointer,
        clientX: start.clientX + ((end.clientX - start.clientX) * step) / steps,
        clientY: start.clientY + ((end.clientY - start.clientY) * step) / steps,
      }),
    )
    await nextFrame()
    await nextFrame()
  }
  document.dispatchEvent(
    new PointerEvent('pointerup', { ...pointer, buttons: 0, ...end }),
  )
}

const monthCell = (container: HTMLElement, day: number) => {
  const key = `2026-12-${String(day).padStart(2, '0')}`
  const cell = container.querySelector<HTMLElement>(
    `[data-slot="calendar-month-grid"] [data-calendar-date="${key}"]`,
  )
  if (!cell) throw new globalThis.Error(`The month shows no day ${key}.`)
  return cell
}

const blockedReason = 'Sem permissão'

const findSelectionBar = async (canvasElement: HTMLElement) =>
  within(
    await within(canvasElement).findByRole('toolbar', {
      name: 'Ações dos itens selecionados',
    }),
  )

const findCheckbox = (canvasElement: HTMLElement, title: string) =>
  within(canvasElement).findByRole('checkbox', {
    name: new RegExp(title),
  })

const tasksTable = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: tasksView.texts.title,
    }),
  )

const expandLabel = (title: string) =>
  tasksView.texts.expandRecord.replace('{label}', title)

const collapseLabel = (title: string) =>
  tasksView.texts.collapseRecord.replace('{label}', title)

const taskRow = (table: HTMLElement, title: string) => {
  const row = within(table)
    .getAllByRole('row')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (row === undefined) throw new Error(`no row for ${title}`)
  return row
}

const tasksList = (container: HTMLElement) =>
  waitFor(() => {
    const list = container.querySelector<HTMLElement>('[data-slot="data-list"]')
    if (list === null) throw new Error('no list')
    return list
  })

const taskArticle = (container: HTMLElement, title: string) => {
  const article = within(container)
    .getAllByRole('article')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (article === undefined) throw new Error(`no article for ${title}`)
  return article
}

const subRecordsLabel = (title: string) =>
  tasksView.texts.subRecordsOf.replace('{label}', title)

const openSubRecordsMenu = async (canvasElement: HTMLElement) => {
  const card = await waitFor(() => taskArticle(canvasElement, 'Lançar o site'))
  await userEvent.click(
    within(card).getByRole('button', {
      name: subRecordsLabel('Lançar o site'),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const campaignsTable = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: campaignsView.texts.title,
    }),
  )

const headerOf = (table: HTMLElement, label: string) =>
  within(table).getByRole('columnheader', { name: label })

const firstCampaign = (table: HTMLElement) =>
  within(table).getAllByRole('row')[1]?.textContent ?? ''

export const RowMenuMovesAndDeletes = meta.story({
  render: () => <Default.Component />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = 'Intimação do processo 0012'
    const menuOf = () =>
      canvas.findByRole('button', { name: `Ações de ${title}` })
    await userEvent.click(await menuOf())
    for (const name of ['Abrir', 'Editar', 'Mover para', 'Excluir'])
      await expect(await screen.findByRole('menuitem', { name })).toBeVisible()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Mover para' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Comercial' }),
    )
    await waitFor(() => {
      const row = canvas.getByText(title).closest('tr')
      expect(row && within(row).getByText('Comercial')).toBeVisible()
    })
    await userEvent.click(await menuOf())
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Excluir' }),
    )
    await waitFor(() => expect(canvas.queryByText(title)).toBeNull())
    await expect(canvas.queryByText(title)).toBeNull()
  },
})

export const ChoosingALayoutMountsOnlyIt = meta.story({
  render: () => <SwitchableOutlet />,
  play: async ({ canvasElement }) => {
    const slot = (name: string) =>
      canvasElement.querySelector(`[data-slot="${name}"]`)

    for (const [index, [nextLabel, nextSlot]] of layoutSlots.entries()) {
      if (index === 0) continue
      const [currentLabel, currentSlot] = layoutSlots[index - 1] ?? []
      if (!(currentLabel && currentSlot))
        throw new globalThis.Error('no previous layout')

      await userEvent.click(
        within(canvasElement).getByRole('button', { name: 'Exibição' }),
      )
      await expect(
        await screen.findByRole('menuitemradio', { name: currentLabel }),
      ).toHaveAttribute('aria-checked', 'true')
      await userEvent.click(
        screen.getByRole('menuitemradio', { name: nextLabel }),
      )
      await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
      await waitFor(() => expect(slot(nextSlot)).not.toBeNull())
      await expect(slot(currentSlot)).toBeNull()
    }
  },
})

export const LayoutChangeReportsItsReason = meta.story({
  render: ({ onPreferencesChange }) => (
    <CollectionProvider
      collection={groupedCollection}
      defaultPreferences={{ layout: 'datatable' }}
      onPreferencesChange={onPreferencesChange}
    >
      <LayoutButtons />
      <PreferencesReadout />
    </CollectionProvider>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button', { name: 'Lista' }))
    await expect(args.onPreferencesChange).toHaveBeenCalledOnce()
    await expect(args.onPreferencesChange).toHaveBeenLastCalledWith(
      { groupBy: 'status', layout: 'list' },
      { reason: 'layout' },
    )
    await expect(canvas.getByText('list · status')).toBeVisible()
  },
})

export const ControlledPreferencesOnlyReportTheChange = meta.story({
  render: ({ onPreferencesChange }) => (
    <CollectionProvider
      collection={groupedCollection}
      onPreferencesChange={onPreferencesChange}
      preferences={{ groupBy: null, layout: 'datatable' }}
    >
      <LayoutButtons />
      <PreferencesReadout />
    </CollectionProvider>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button', { name: 'Kanban' }))
    await expect(args.onPreferencesChange).toHaveBeenCalledOnce()
    await expect(args.onPreferencesChange).toHaveBeenLastCalledWith(
      { groupBy: null, layout: 'kanban' },
      { reason: 'layout' },
    )
    await expect(canvas.getByText('datatable · none')).toBeVisible()
  },
})

export const OpeningARowCallsOnRowOpen = meta.story({
  render: ({ onRowOpen }) => <Outlet onRowOpen={onRowOpen} />,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Abrir registro' }),
    )

    await expect(args.onRowOpen).toHaveBeenCalledOnce()
    await expect(args.onRowOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: 'a', original: firstItem }),
    )
  },
})

export const ColumnSettingsPickTheColorAndCollapse = meta.story({
  render: () => <BoardWithColumnSettings />,
  play: async ({ canvasElement }) => {
    const region = () =>
      within(canvasElement).getByRole('region', { name: /^A fazer/ })

    await userEvent.click(
      within(region()).getByRole('button', { name: /^Configurar seção/ }),
    )
    const settings = within(await screen.findByRole('dialog'))
    await expect(settings.getByRole('radio', { name: 'Cinza' })).toBeChecked()
    await expect(
      settings.getByRole('radio', { name: 'Vermelho' }),
    ).not.toBeChecked()
    await userEvent.click(settings.getByRole('radio', { name: 'Vermelho' }))
    await expect(
      settings.getByRole('radio', { name: 'Vermelho' }),
    ).toBeChecked()

    await userEvent.click(
      settings.getByRole('switch', { name: 'Recolher coluna' }),
    )
    await waitFor(() =>
      expect(region().closest('[data-slot="kanban-column"]')).toHaveAttribute(
        'data-collapsed',
        'true',
      ),
    )

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
})

export const MovingACardCallsOnRecordChange = meta.story({
  render: ({ onRecordChange }) => <Board onRecordChange={onRecordChange} />,
  play: async ({ args, canvasElement }) => {
    within(canvasElement)
      .getByRole('button', { name: 'Mover card Primeiro item' })
      .focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await expect(args.onRecordChange).toHaveBeenCalledOnce()
    await expect(args.onRecordChange).toHaveBeenLastCalledWith({
      grouping: 'status',
      previousRecord: firstItem,
      reason: 'grouping',
      record: { ...firstItem, status: 'done' },
    })
  },
})

export const OnRecordMoveTakesTheMoveFromOnRecordChange = meta.story({
  render: ({ onRecordChange, onRecordMove }) => (
    <Board onRecordChange={onRecordChange} onRecordMove={onRecordMove} />
  ),
  play: async ({ args, canvasElement }) => {
    await dragWithPointer(
      column(canvasElement, 'A fazer').getByText('Primeiro item'),
      column(canvasElement, 'Concluído').getByText('Segundo item'),
    )
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await waitFor(() => expect(args.onRecordMove).toHaveBeenCalledOnce())
    await expect(args.onRecordMove).toHaveBeenLastCalledWith(
      expect.objectContaining({
        card: firstItem,
        sourceGroup: expect.objectContaining({ value: 'todo' }),
        targetGroup: expect.objectContaining({ value: 'done' }),
      }),
    )
    await expect(args.onRecordChange).not.toHaveBeenCalled()
  },
})

export const EnterCommitsTheTrimmedSearch = meta.story({
  render: ({ onCommit }) => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      left={
        <CollectionSearchField
          {...collectionSearchFieldPtBr}
          label="Buscar contatos"
          onCommit={onCommit}
          placeholder="Buscar contatos"
        />
      }
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.type(searchbox(canvasElement), '  ana  ')
    await expect(args.onCommit).not.toHaveBeenCalled()

    await userEvent.keyboard('{Enter}')
    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenLastCalledWith('ana')
  },
})

export const ClearingTheSearchCommitsAnEmptyValue = meta.story({
  render: ({ onCommit }) => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      left={
        <CollectionSearchField
          {...collectionSearchFieldPtBr}
          label="Buscar contatos"
          onCommit={onCommit}
          placeholder="Buscar contatos"
          value="ana"
        />
      }
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.clear(searchbox(canvasElement))
    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenLastCalledWith('')
  },
})

export const SearchFollowsAValueChangedOutside = meta.story({
  render: () => <ExternalSearchValue />,
  play: async ({ canvasElement }) => {
    const field = searchbox(canvasElement)

    await expect(field).toHaveValue('ana')
    await userEvent.type(field, 'x', {
      initialSelectionEnd: 3,
      initialSelectionStart: 3,
    })
    await expect(field).toHaveValue('anax')

    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Voltar para a busca salva',
      }),
    )
    await expect(field).toHaveValue('bruno')
  },
})

export const PickingAFilterOptionReportsIt = meta.story({
  render: ({ onValueChange }) => (
    <FilterSubmenu onValueChange={onValueChange} value="person" />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    await expect(
      await screen.findByRole('menuitemradio', { name: 'Pessoa' }),
    ).toHaveAttribute('aria-checked', 'true')

    await userEvent.click(
      screen.getByRole('menuitemradio', { name: 'Organização' }),
    )
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('organization')
    await closeMenus()
  },
})

export const PickingAllReportsAnEmptyFilter = meta.story({
  render: ({ onValueChange }) => (
    <FilterSubmenu onValueChange={onValueChange} value="person" />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Todos' }),
    )
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('')
    await closeMenus()
  },
})

export const AllCanBePickedWhileTheOptionsLoad = meta.story({
  render: ({ onValueChange }) => (
    <FilterSubmenu loading onValueChange={onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    const allOption = await screen.findByRole('menuitemradio', {
      name: 'Todos',
    })
    const submenu = allOption.closest('[role="menu"]') as HTMLElement
    await expect(submenu).toHaveAttribute('aria-busy', 'true')
    await expect(
      submenu.querySelectorAll('[data-slot="skeleton"]'),
    ).toHaveLength(3)
    await expect(within(submenu).getAllByRole('menuitemradio')).toEqual([
      allOption,
    ])

    await userEvent.click(allOption)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('')
    await closeMenus()
  },
})

export const CheckingFilterOptionsKeepsTheMenuOpen = meta.story({
  render: ({ onValueChange }) => (
    <PhaseFilterSubmenu onValueChange={onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const triage = await screen.findByRole('menuitemcheckbox', {
      name: 'Triagem',
    })
    await userEvent.click(triage)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['triage'])
    await expect(triage).toBeVisible()
    await expect(triage).toHaveAttribute('aria-checked', 'true')

    await userEvent.click(
      screen.getByRole('menuitemcheckbox', { name: 'Apelação' }),
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      'triage',
      'appeal',
    ])

    await userEvent.click(triage)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['appeal'])
    await expect(triage).toHaveAttribute('aria-checked', 'false')
    await expect(args.onValueChange).toHaveBeenCalledTimes(3)
    await closeMenus()
  },
})

export const ClearItemUnchecksEveryFilterOption = meta.story({
  render: ({ onValueChange }) => (
    <PhaseFilterSubmenu
      clearLabel="Todas as fases"
      defaultValue={['triage', 'appeal']}
      onValueChange={onValueChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const clear = await screen.findByRole('menuitemcheckbox', {
      name: 'Todas as fases',
    })
    await expect(clear).toHaveAttribute('aria-checked', 'false')

    await userEvent.click(clear)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith([])
    await expect(clear).toHaveAttribute('aria-checked', 'true')
    await expect(
      screen.getByRole('menuitemcheckbox', { name: 'Triagem' }),
    ).toHaveAttribute('aria-checked', 'false')

    await userEvent.click(clear)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(clear).toHaveAttribute('aria-checked', 'true')
    await closeMenus()
  },
})

export const PickingTheChosenSortKeepsIt = meta.story({
  render: ({ onValueChange }) => (
    <DeadlineSortSubmenu onValueChange={onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Ordenação' }),
    )

    const internal = await screen.findByRole('menuitemradio', {
      name: 'Data interna',
    })
    const submenu = internal.closest('[role="menu"]') as HTMLElement
    await expect(within(submenu).getAllByRole('menuitemradio')).toHaveLength(2)
    await expect(checkedSorts(submenu)).toEqual(['Data fatal'])

    await userEvent.click(internal)
    await expect(args.onValueChange).toHaveBeenLastCalledWith('internal')
    await waitFor(() => expect(checkedSorts(submenu)).toEqual(['Data interna']))

    await userEvent.click(internal)
    await expect(checkedSorts(submenu)).toEqual(['Data interna'])
    await expect(args.onValueChange).not.toHaveBeenCalledWith('')
    await closeMenus()
  },
})

export const SwitchingTheDefinitionStartsItsOwnState = meta.story({
  render: ({ onScreenChange }) => (
    <LibraryPage onScreenChange={onScreenChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const { columns: bookColumns, filters: bookFilters } = booksView.labels
    const { columns, filters, options } = authorsView.labels
    await expect(columnHeaders(canvasElement)).toEqual([
      bookColumns.title,
      bookColumns.author,
    ])

    await userEvent.click(
      within(canvasElement).getByRole('radio', { name: 'Autores' }),
    )
    await waitFor(() =>
      expect(columnHeaders(canvasElement)).toEqual([
        columns.name,
        columns.country,
      ]),
    )
    await expect(args.onScreenChange).toHaveBeenCalledTimes(1)
    await expect(args.onScreenChange).toHaveBeenCalledWith({
      context: 'authors',
      state: initialCollectionState(authorsView),
    })

    const menu = await openDisplay(canvasElement)
    await expect(
      menu.queryByRole('menuitem', {
        name: startsWith(bookFilters.genre),
      }),
    ).toBeNull()
    await userEvent.click(
      menu.getByRole('menuitem', { name: startsWith(filters.country) }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: startsWith(options.country.pt),
      }),
    )
    await expect(args.onScreenChange).toHaveBeenCalledTimes(2)
    await expect(args.onScreenChange).toHaveBeenLastCalledWith({
      context: 'authors',
      state: expect.objectContaining({ filters: { country: 'pt' } }),
    })
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
})

export const SwitchingTheDefinitionUncontrolledShowsItsColumns = meta.story({
  render: () => <UncontrolledLibraryPage />,
  play: async ({ canvasElement }) => {
    const { columns } = authorsView.labels
    await userEvent.click(
      within(canvasElement).getByRole('radio', { name: 'Autores' }),
    )
    await waitFor(() =>
      expect(columnHeaders(canvasElement)).toEqual([
        columns.name,
        columns.country,
      ]),
    )
    await expect(columnHeaders(canvasElement)).toEqual([
      columns.name,
      columns.country,
    ])
  },
})

export const KeyboardReorderReportsOneAction = meta.story({
  render: ({ onAction, onStateChange }) => (
    <RoutingRules onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(
      within(rulesTable(canvasElement)).getByRole('columnheader', {
        name: vocabulary.collection.reorderColumn,
      }),
    ).toBeInTheDocument()
    const handle = await firstReorderHandle(canvasElement)
    await waitFor(() => expect(handle).toHaveAttribute('aria-pressed', 'false'))
    handle.focus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(liveRegionText()).toBe(
        'Pegou Clientes enterprise na posição 1 de 4.',
      ),
    )
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() => expect(args.onAction).toHaveBeenCalledTimes(1))
    await expect(args.onAction).toHaveBeenCalledWith({
      fromIndex: 0,
      id: 'r1',
      overId: 'r2',
      toIndex: 1,
      type: 'reorder',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(ruleNames(canvasElement)).toEqual([
        'Pedidos de reembolso',
        'Clientes enterprise',
        'Falhas de integração',
        'Demais solicitações',
      ]),
    )
    await expect(liveRegionText()).toBe(
      'Soltou Clientes enterprise na posição 2 de 4.',
    )
  },
})

export const EscapeCancelsTheReorder = meta.story({
  render: ({ onAction, onStateChange }) => (
    <RoutingRules onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const handle = await firstReorderHandle(canvasElement)
    handle.focus()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')

    await waitFor(() =>
      expect(liveRegionText()).toBe(
        'Movimento de Clientes enterprise cancelado.',
      ),
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expect(ruleNames(canvasElement)[0]).toBe('Clientes enterprise')
  },
})

export const PointerDragReportsOneReorder = meta.story({
  render: ({ onAction, onStateChange }) => (
    <RoutingRules onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const handle = await firstReorderHandle(canvasElement)
    const target = within(rulesTable(canvasElement)).getByText(
      'Falhas de integração',
    )
    const from = handle.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const center = { x: from.x + from.width / 2, y: from.y + from.height / 2 }
    const over = { x: center.x, y: to.y + to.height / 2 }
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    await user.pointer({ coords: center, keys: '[MouseLeft>]', target: handle })
    await user.pointer({ coords: { x: center.x, y: center.y + 12 } })
    await sleep(100)
    await user.pointer({ coords: over })
    await sleep(200)
    await user.pointer({ coords: { x: over.x, y: over.y + 2 } })
    await sleep(200)
    await user.pointer({ keys: '[/MouseLeft]' })

    await waitFor(() => expect(args.onAction).toHaveBeenCalledTimes(1))
    await expect(args.onAction.mock.calls[0]?.[0]).toMatchObject({
      fromIndex: 0,
      id: 'r1',
      type: 'reorder',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const KanbanGroupSlotReportsItsEvent = meta.story({
  render: ({ onAction, onStateChange }) => (
    <OwnerBoard onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const legal = await waitFor(() => regionOf(canvasElement, 'Jurídico'))
    for (const area of ['Jurídico', 'Financeiro', 'Comercial']) {
      await expect(
        regionOf(canvasElement, area).getByRole('button', {
          name: `Nova entrada em ${area}`,
        }),
      ).toBeVisible()
    }
    await userEvent.click(
      legal.getByRole('button', { name: 'Nova entrada em Jurídico' }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'createIn',
      payload: 'legal',
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const OnlyAMovableGroupingDragsItsCards = meta.story({
  render: ({ onAction, onStateChange }) => (
    <OwnerBoard onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const legal = await waitFor(() => regionOf(canvasElement, 'Jurídico'))
    // The drag handle shows on hover or focus only, so it is present, not visible.
    await expect(
      legal.getByRole('button', { name: dragHandleName('e1') }),
    ).toBeInTheDocument()

    await chooseGrouping(canvasElement, 'Responsável')
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ groupBy: 'owner', layout: 'kanban' }),
      { groupBy: 'owner', type: 'groupBy' },
    )
    const marina = await waitFor(() => regionOf(canvasElement, 'Marina Costa'))
    await expect(marina.getByText(titleOf('e1'))).toBeVisible()
    await expect(
      within(canvasElement).queryAllByRole('button', { name: /^Mover / }),
    ).toHaveLength(0)
    await expect(
      marina.getByRole('button', { name: 'Nova entrada em Marina Costa' }),
    ).toBeVisible()

    await chooseGrouping(canvasElement, 'Área')
    clearReports(args)
    const legalAgain = await waitFor(() => regionOf(canvasElement, 'Jurídico'))
    legalAgain.getByRole('button', { name: dragHandleName('e1') }).focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      groupBy: 'area',
      id: 'e1',
      to: 'finance',
      type: 'move',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const PickingADensityReportsItOnce = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Products onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = await productsGrid(canvasElement)
    await expect(grid).toHaveAttribute('data-density', 'medium')
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: startsWith(vocabulary.viewSettings.density),
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: startsWith(vocabulary.viewDensity.compact),
      }),
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ density: 'compact', layout: 'datagrid' }),
      { density: 'compact', type: 'density' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(grid).toHaveAttribute('data-density', 'compact'))
    await expect(grid).toHaveAttribute('data-density', 'compact')
  },
})

export const HidingAColumnReportsItOnce = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Products onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = within(await productsGrid(canvasElement))
    await expect(
      grid.getByRole('columnheader', {
        name: productsView.labels.columns.category,
      }),
    ).toBeVisible()
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', {
        name: productsView.labels.columns.category,
      }),
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        visibleColumns: ['name', 'price', 'stock'],
      }),
      { type: 'visibleColumns', visibleColumns: ['name', 'stock', 'price'] },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        grid.queryByRole('columnheader', {
          name: productsView.labels.columns.category,
        }),
      ).toBeNull(),
    )
    await expect(
      grid.queryByRole('columnheader', {
        name: productsView.labels.columns.category,
      }),
    ).toBeNull()
  },
})

export const EnterInACellReportsTheEdit = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Products onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = await productsGrid(canvasElement)
    await editStock(grid, 'p2', '12')
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'stock',
      id: 'p2',
      type: 'edit',
      value: 12,
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    const cell = stockCell(grid, 'p2')
    await waitFor(() => expect(within(cell).getByText('12')).toBeVisible())
    await expect(cell.querySelector('[data-changed]')).not.toBeNull()
  },
})

export const FailedEditShowsItsErrorInTheCell = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Products onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = await productsGrid(canvasElement)
    const input = await editStock(grid, 'p5', 'três')
    await userEvent.keyboard('{Enter}')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(
      within(stockCell(grid, 'p5')).getByText('Use um número inteiro.'),
    ).toBeVisible()
    await expect(args.onAction).not.toHaveBeenCalled()

    await userEvent.clear(input)
    await userEvent.type(input, '-2')
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'stock',
      id: 'p5',
      type: 'edit',
      value: -2,
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    const cell = stockCell(grid, 'p5')
    await waitFor(() =>
      expect(within(cell).getByText(negativeStock)).toBeVisible(),
    )
    await expect(cell).toHaveAttribute('data-invalid')
    await expect(
      within(cell).getByRole('button', {
        name: startsWith(productsView.labels.columns.stock),
      }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(within(cell).getByText('3')).toBeVisible()
    await expect(cell.querySelector('[data-changed]')).toBeNull()
  },
})

export const ChoosingRowsPerPageReportsOneChange = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Members
      defaultState={{ page: 3 }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const table = await membersTable(canvasElement)
    await expect(recordRows(table)).toHaveLength(10)
    await expect(canvas.getByText('21–30 de 45')).toBeVisible()

    await choosePageSize(canvasElement, 20)

    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 20 }),
      { pageSize: 20, type: 'pageSize' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(recordRows(table)).toHaveLength(20))
    await expect(canvas.getByText('1–20 de 45')).toBeVisible()
    await expect(canvas.getByText('1 / 3')).toBeVisible()
  },
})

export const SaveAndResetCountThePageSize = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Members onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const table = await membersTable(canvasElement)
    let menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', { name: vocabulary.viewSettings.reset }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenus()

    await choosePageSize(canvasElement, 50)
    await waitFor(() => expect(recordRows(table)).toHaveLength(45))
    clearReports(args)

    menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: vocabulary.viewSettings.savePreference,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ pageSize: 50 }),
      type: 'savePreference',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await closeMenus()

    clearReports(args)
    menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', { name: vocabulary.viewSettings.reset }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 10 }),
      { type: 'resetSettings' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await waitFor(() => expect(recordRows(table)).toHaveLength(10))
  },
})

export const CollapsingAGroupKeepsItsSubtotals = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Accounts
      defaultState={{ layout: 'datagrid' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = await waitFor(() =>
      within(canvasElement).getByRole('grid', {
        name: accountsView.texts.title,
      }),
    )
    const southRow = await groupRow(grid, south)
    await expect(groupCell(southRow, 'arr')).toHaveTextContent(
      shownMoney(245_500),
    )
    await expect(groupCell(southRow, 'owner')).toHaveTextContent('Bruna, Caio')
    await userEvent.click(
      within(southRow).getByRole('button', {
        name: ptBRVocabularyLabels.collection.collapseGroup.replace(
          '{group}',
          south,
        ),
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['south'] }),
      { collapsed: true, groupId: 'south', type: 'collapseGroup' },
    )
    await expect(
      groupCell(await groupRow(grid, south), 'arr'),
    ).toHaveTextContent(shownMoney(245_500))
    await expect(args.onAction).not.toHaveBeenCalled()
  },
})

export const CalendarSlotsChangeThePeriod = meta.story({
  render: () => (
    <ReschedulingCalendar
      locale="pt-BR"
      defaultState={{ layout: 'calendar' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const groups = Array.from(
      canvasElement.querySelector('[role="toolbar"]')?.children ?? [],
    ) as HTMLElement[]
    await expect(groups).toHaveLength(3)
    const [left, center, right] = groups as [
      HTMLElement,
      HTMLElement,
      HTMLElement,
    ]

    await expect(left).toHaveTextContent('Mês')
    await expect(within(left).queryByRole('group')).toBeNull()
    await expect(
      within(center).getByRole('group', { name: 'Período' }),
    ).toBeInTheDocument()
    await expect(
      within(right).getByRole('button', { name: 'Exibição' }),
    ).toBeInTheDocument()

    await userEvent.click(
      within(center).getByRole('button', { name: 'Semana' }),
    )
    await expect(left).toHaveTextContent('Semana')
  },
})

export const PickingASortReportsItAndGoesToPageOne = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      {...paged}
      defaultState={{ page: 2 }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await chooseInDisplay(
      canvasElement,
      vocabulary.viewSettings.sortBy,
      entriesView.labels.sorts.oldest,
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const UncheckingDescendingFlipsTheSort = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openDisplay(canvasElement)
    const descending = menu.getByRole('menuitemcheckbox', {
      name: vocabulary.viewSettings.sortDescending,
    })
    await expect(descending).toBeChecked()
    await userEvent.click(descending)
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'newest' } }),
      { sort: { direction: 'asc', id: 'newest' }, type: 'sort' },
    )
    await expect(descending).not.toBeChecked()
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
  },
})

export const PickingAFilterReportsItAndKeepsTheRows = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      {...paged}
      defaultState={{ page: 2 }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const rowTexts = () =>
      tableRows(canvasElement).map((row) => row.textContent)
    const before = rowTexts()
    await expect(before).toHaveLength(entries.length)
    await chooseInDisplay(
      canvasElement,
      entriesView.labels.filters.read,
      entriesView.labels.options.read.unread,
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { read: 'unread' }, page: 1 }),
      { filter: 'read', type: 'filter', value: 'unread' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(rowTexts()).toEqual(before)

    clearReports(args)
    await chooseInDisplay(
      canvasElement,
      entriesView.labels.filters.area,
      areaLabelOf('legal'),
      'menuitemcheckbox',
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { area: ['legal'], read: 'unread' } }),
      { filter: 'area', type: 'filter', value: ['legal'] },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(rowTexts()).toEqual(before)
  },
})

export const ClearingTheFiltersReportsOneChange = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      {...paged}
      defaultState={{ filters: { area: ['legal'], read: 'unread' }, page: 2 }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: vocabulary.viewSettings.clearFilters,
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: {}, page: 1 }),
      { type: 'clearFilters' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const PickingAViewResetsTheFiltersAndThePage = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      {...paged}
      defaultState={{ filters: { read: 'read' }, page: 2, view: 'late' }}
      definition={scopedView}
      parts={scopedParts}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const views = await openViews(canvasElement, entriesView.labels.views.late)
    await userEvent.click(
      views.getByRole('button', {
        name: startsWith(entriesView.labels.views.unread),
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: {},
        page: 1,
        savedViewId: null,
        view: 'unread',
      }),
      { type: 'view', view: 'unread' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const RunningASelectionActionClearsTheSelection = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(selectBox(canvasElement, 'e1'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      { selectedIds: ['e1'], type: 'select' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()

    args.onStateChange.mockClear()
    await userEvent.click(selectBox(canvasElement, 'e3'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e1', 'e3'] }),
      { selectedIds: ['e1', 'e3'], type: 'select' },
    )

    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: vocabulary.collection.selectionActions,
      }),
    )
    await expect(
      bar.getByText(
        fill(vocabulary.collectionCount.selectedCount.other, {
          count: 2,
        }),
      ),
    ).toBeVisible()
    await expect(
      bar.getByRole('button', { name: entriesView.labels.actions.open }),
    ).toBeDisabled()

    clearReports(args)
    await userEvent.click(
      bar.getByRole('button', { name: entriesView.labels.actions.markRead }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { cause: 'action', selectedIds: [], type: 'select' },
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e1'],
      type: 'run',
    })
    await expect(args.onStateChange.mock.invocationCallOrder[0]).toBeLessThan(
      args.onAction.mock.invocationCallOrder[0] as number,
    )
    await waitFor(() =>
      expect(
        within(canvasElement).queryByRole('toolbar', {
          name: vocabulary.collection.selectionActions,
        }),
      ).toBeNull(),
    )
    await expect(selectBox(canvasElement, 'e1')).not.toBeChecked()
  },
})

export const NextPageReportsItAndShowsItsRange = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox {...paged} onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="collection-pagination"]',
    )
    if (!footer)
      throw new globalThis.Error('The collection has no pagination footer.')
    const range = within(footer)
    const pagination = within(
      range.getByRole('navigation', {
        name: vocabulary.collection.pagination,
      }),
    )
    await expect(
      range.getByText(
        fill(vocabulary.collection.pageRange, {
          first: 1,
          last: 8,
          total: 24,
        }),
      ),
    ).toBeVisible()
    await userEvent.click(
      pagination.getByRole('button', {
        name: vocabulary.collection.nextPage,
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(
      await range.findByText(
        fill(vocabulary.collection.pageRange, {
          first: 9,
          last: 16,
          total: 24,
        }),
      ),
    ).toBeVisible()
  },
})

export const OpeningARecordReportsIt = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', {
        name: fill(vocabulary.collection.openRecord, {
          label: titleOf('e4'),
        }),
      }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', {
        name: fill(vocabulary.collection.openRecord, {
          label: titleOf('e1'),
        }),
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      id: 'e1',
      type: 'open',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const RowMenuRunsItsAction = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(rowMenu(canvasElement, 'e3')).toBeNull()
    const trigger = rowMenu(canvasElement, 'e1')
    if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: entriesView.labels.actions.markRead,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e1'],
      type: 'run',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const GalleryRowMenuRunsItsAction = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Collection
      {...layoutsProps}
      defaultState={{ layout: 'gallery' }}
      definition={layoutsView}
      parts={layoutsParts}
      locale="pt-BR"
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const trigger = rowMenu(canvasElement, 'e1')
    if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
    await userEvent.click(trigger)
    await expect(
      await screen.findByRole('menuitem', {
        name: entriesView.labels.actions.open,
      }),
    ).toBeVisible()
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: entriesView.labels.actions.markRead,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e1'],
      type: 'run',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const CreateReportsTheChosenOption = meta.story({
  render: ({ onAction, onStateChange }) => (
    <>
      <Inbox
        definition={plainCreateView}
        onAction={onAction}
        onStateChange={onStateChange}
        parts={plainCreateParts}
      />
      <Inbox
        definition={createMenuView}
        onAction={onAction}
        onStateChange={onStateChange}
        parts={createMenuParts}
      />
    </>
  ),
  play: async ({ args, canvasElement }) => {
    const [plain, menu] = within(canvasElement).getAllByRole('button', {
      name: vocabulary.collection.create,
    })
    await userEvent.click(plain)
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenLastCalledWith({ type: 'create' })

    await userEvent.click(menu)
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: createMenuView.labels.create.task,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(2)
    await expect(args.onAction).toHaveBeenLastCalledWith({
      option: 'task',
      type: 'create',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const PickingASortKeepsTheGivenOrder = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      definition={ownerSortView}
      parts={ownerSortParts}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const expectGivenOrder = async () => {
      const rows = tableRows(canvasElement)
      await expect(rows).toHaveLength(entries.length)
      for (const [index, entry] of entries.entries()) {
        await expect(rows[index]).toHaveTextContent(entry.title)
      }
    }
    await expectGivenOrder()
    await chooseInDisplay(
      canvasElement,
      vocabulary.viewSettings.sortBy,
      ownerSortView.labels.sorts.owner,
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'owner' } }),
      { sort: { direction: 'asc', id: 'owner' }, type: 'sort' },
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expectGivenOrder()
  },
})

export const RetryReportsAndIsSafeWithoutAHandler = meta.story({
  render: ({ onAction, onStateChange }) => (
    <>
      <section aria-label="With handler">
        <Inbox
          definition={titledView('Com tratador')}
          error
          onAction={onAction}
          onStateChange={onStateChange}
        />
      </section>
      <section aria-label="Without handler">
        <Inbox definition={titledView('Sem tratador')} error />
      </section>
    </>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const handled = within(canvas.getByRole('region', { name: 'With handler' }))
    const bare = within(canvas.getByRole('region', { name: 'Without handler' }))
    await expect(handled.queryByRole('table')).toBeNull()
    await expect(
      handled.getByRole('toolbar', { name: vocabulary.collection.toolbar }),
    ).toBeVisible()
    await expect(handled.getByRole('alert')).toBeVisible()
    await expect(
      handled.getByText(vocabulary.viewStatus.errorTitle),
    ).toBeVisible()
    await expect(
      handled.getByText(vocabulary.viewStatus.errorDescription),
    ).toBeVisible()
    await userEvent.click(
      handled.getByRole('button', { name: vocabulary.viewStatus.retry }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({ type: 'retry' })
    await expect(args.onStateChange).not.toHaveBeenCalled()

    const bareRetry = bare.getByRole('button', {
      name: vocabulary.viewStatus.retry,
    })
    await expect(bareRetry).toBeVisible()
    await expect(userEvent.click(bareRetry)).resolves.toBeUndefined()
    await expect(args.onAction).toHaveBeenCalledTimes(1)
  },
})

export const CreatedViewIsPickedRenamedAndDeleted = meta.story({
  render: ({ onAction, onStateChange }) => (
    <EditableSavedViews onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    let views = await openViews(canvasElement, entriesView.labels.views.all)
    await userEvent.click(
      views.getByRole('button', { name: vocabulary.viewSwitcher.create }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      operation: 'create',
      savedViewId: null,
      type: 'savedView',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onAction).toHaveBeenCalledTimes(1)

    clearReports(args)
    views = await openViews(canvasElement, entriesView.labels.views.all)
    await userEvent.click(
      views.getByRole('button', {
        name: startsWith(createdView.label),
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, savedViewId: createdView.id }),
      { savedViewId: createdView.id, type: 'savedView' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)

    clearReports(args)
    views = await openViews(canvasElement, createdView.label)
    let menu = await openViewOptions(views, createdView.label)
    await userEvent.click(
      menu.getByRole('menuitem', { name: vocabulary.viewSwitcher.rename }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      operation: 'rename',
      savedViewId: createdView.id,
      type: 'savedView',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onAction).toHaveBeenCalledTimes(1)

    clearReports(args)
    views = await openViews(canvasElement, renamedLabel)
    menu = await openViewOptions(views, renamedLabel)
    await userEvent.click(
      menu.getByRole('menuitem', { name: vocabulary.viewSwitcher.delete }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      operation: 'delete',
      savedViewId: createdView.id,
      type: 'savedView',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onAction).toHaveBeenCalledTimes(1)
  },
})

export const EachSavedViewOperationReportsItself = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      defaultState={{
        savedViewId: 'legal-open',
        sort: { direction: 'asc', id: 'oldest' },
      }}
      savedViewModified
      savedViews={savedEntryViews}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const current = savedEntryViews[0].label
    const other = savedEntryViews[1]

    clearReports(args)
    let views = await openViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: vocabulary.viewSwitcher.create }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      operation: 'create',
      savedViewId: null,
      type: 'savedView',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onAction).toHaveBeenCalledTimes(1)

    clearReports(args)
    views = await openViews(canvasElement, current)
    await userEvent.click(views.getByRole('button', { name: updatePrefix }))
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      operation: 'update',
      savedViewId: 'legal-open',
      type: 'savedView',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onAction).toHaveBeenCalledTimes(1)

    for (const [operation, label] of [
      ['rename', vocabulary.viewSwitcher.rename],
      ['duplicate', vocabulary.viewSwitcher.duplicate],
      ['delete', vocabulary.viewSwitcher.delete],
    ] as const) {
      clearReports(args)
      views = await openViews(canvasElement, current)
      const menu = await openViewOptions(views, other.label)
      await userEvent.click(menu.getByRole('menuitem', { name: label }))
      await expect(args.onAction).toHaveBeenCalledTimes(1)
      await expect(args.onAction).toHaveBeenCalledWith({
        operation,
        savedViewId: other.id,
        type: 'savedView',
      })
      await expect(args.onStateChange).not.toHaveBeenCalled()
      await expectViewsClosed()
      await expect(args.onAction).toHaveBeenCalledTimes(1)
    }

    clearReports(args)
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    const display = await openDisplay(canvasElement)
    await userEvent.click(
      display.getByRole('menuitem', {
        name: vocabulary.viewSettings.savePreference,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ savedViewId: 'legal-open' }),
      type: 'savePreference',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onAction).toHaveBeenCalledTimes(1)

    clearReports(args)
    views = await openViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: startsWith(other.label) }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, savedViewId: other.id }),
      { savedViewId: other.id, type: 'savedView' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const GroupingTheTableReportsAndCollapses = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      onAction={onAction}
      onStateChange={onStateChange}
      records={groupedEntries}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const legal = areaLabelOf('legal')
    const collapseLegal = {
      name: startsWith(
        fill(vocabulary.collection.collapseGroup, { group: legal }),
      ),
    }
    await expect(canvas.queryByRole('button', collapseLegal)).toBeNull()

    await chooseInDisplay(
      canvasElement,
      vocabulary.viewSettings.groupBy,
      entriesView.labels.groupings.area,
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        collapsedGroupIds: [],
        groupBy: 'area',
        page: 1,
      }),
      { groupBy: 'area', type: 'groupBy' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)

    clearReports(args)
    await userEvent.click(await canvas.findByRole('button', collapseLegal))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['legal'] }),
      { collapsed: true, groupId: 'legal', type: 'collapseGroup' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(canvas.queryByText(titleOf('e1'))).toBeNull())
    await expect(
      canvas.getByRole('button', {
        name: startsWith(
          fill(vocabulary.collection.expandGroup, { group: legal }),
        ),
      }),
    ).toBeVisible()
  },
})

export const ControlledStateMovesWithEachChange = meta.story({
  render: ({ onAction, onStateChange }) => (
    <ControlledEntries
      {...paged}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(selectBox(canvasElement, 'e3')).toBeChecked()
    await expect(selectBox(canvasElement, 'e1')).not.toBeChecked()
    await expectRange(canvasElement, { first: 9, last: 16 })
    await expect(
      within(canvasElement).getByText(
        fill(vocabulary.collectionCount.selectedCount.one, {
          count: 1,
        }),
      ),
    ).toBeVisible()

    await userEvent.click(selectBox(canvasElement, 'e1'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 2,
        selectedIds: expect.arrayContaining(['e1', 'e3']),
      }),
      { selectedIds: expect.arrayContaining(['e1', 'e3']), type: 'select' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(selectBox(canvasElement, 'e1')).toBeChecked())
    await expect(selectBox(canvasElement, 'e3')).toBeChecked()
    await expect(
      within(canvasElement).getByText(
        fill(vocabulary.collectionCount.selectedCount.other, {
          count: 2,
        }),
      ),
    ).toBeVisible()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)

    clearReports(args)
    await userEvent.click(nextPage(canvasElement))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 3, selectedIds: [] }),
      { page: 3, type: 'page' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expectRange(canvasElement, { first: 17, last: 24 }))
    await waitFor(() => expect(selectionBar(canvasElement)).toBeNull())
    await expect(selectBox(canvasElement, 'e1')).not.toBeChecked()
    await expect(selectBox(canvasElement, 'e3')).not.toBeChecked()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)

    clearReports(args)
    await chooseInDisplay(
      canvasElement,
      vocabulary.viewSettings.sortBy,
      entriesView.labels.sorts.oldest,
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await waitFor(() => expectRange(canvasElement, { first: 1, last: 8 }))

    const sortMenu = await openDisplay(canvasElement)
    await userEvent.click(
      sortMenu.getByRole('menuitem', {
        name: startsWith(vocabulary.viewSettings.sortBy),
      }),
    )
    await expect(
      await screen.findByRole('menuitemradio', {
        name: startsWith(entriesView.labels.sorts.oldest),
      }),
    ).toBeChecked()
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const RejectedChangesKeepTheControlledState = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      {...paged}
      state={initialCollectionState(entriesView)}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const select = { selectedIds: ['e1'], type: 'select' }
    await userEvent.click(selectBox(canvasElement, 'e1'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      select,
    )
    await expect(selectBox(canvasElement, 'e1')).not.toBeChecked()
    await expect(selectionBar(canvasElement)).toBeNull()

    await userEvent.click(selectBox(canvasElement, 'e1'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(2)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      select,
    )
    await expect(selectBox(canvasElement, 'e1')).not.toBeChecked()
    await expect(args.onAction).not.toHaveBeenCalled()

    clearReports(args)
    await userEvent.click(nextPage(canvasElement))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expectRange(canvasElement, { first: 1, last: 8 })

    await userEvent.click(nextPage(canvasElement))
    await expect(args.onStateChange).toHaveBeenCalledTimes(2)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expectRange(canvasElement, { first: 1, last: 8 })
    await expect(args.onAction).not.toHaveBeenCalled()
  },
})

export const ChangingThePageClearsTheSelection = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox {...paged} onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(selectBox(canvasElement, 'e1'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(
      await within(canvasElement).findByRole('toolbar', {
        name: vocabulary.collection.selectionActions,
      }),
    ).toBeVisible()

    clearReports(args)
    await userEvent.click(nextPage(canvasElement))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2, selectedIds: [] }),
      { page: 2, type: 'page' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(selectionBar(canvasElement)).toBeNull())
    await expect(selectBox(canvasElement, 'e1')).not.toBeChecked()

    clearReports(args)
    await userEvent.click(selectBox(canvasElement, 'e5'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e5'] }),
      { selectedIds: ['e5'], type: 'select' },
    )
    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: vocabulary.collection.selectionActions,
      }),
    )
    await expect(
      bar.getByText(
        fill(vocabulary.collectionCount.selectedCount.one, {
          count: 1,
        }),
      ),
    ).toBeVisible()

    clearReports(args)
    await userEvent.click(
      bar.getByRole('button', { name: entriesView.labels.actions.markRead }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e5'],
      type: 'run',
    })
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const SwitchingLayoutsKeepsTheStateAndTheSelection = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Collection
      {...layoutsProps}
      {...paged}
      defaultState={keptState}
      definition={layoutsView}
      parts={layoutsParts}
      locale="pt-BR"
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const selected = fill(vocabulary.collectionCount.selectedCount.one, {
      count: 1,
    })
    await expect(tableRows(canvasElement)).toHaveLength(entries.length)
    await expect(selectBox(canvasElement, 'e1')).toBeChecked()

    await chooseLayout(canvasElement, 'list')
    await expectLayoutChange(args, 'list')
    await waitFor(() =>
      expect(listRows(canvasElement)).toHaveLength(entries.length),
    )
    await expect(within(canvasElement).queryByRole('table')).toBeNull()
    const firstRow = recordOf(listRows(canvasElement), 'e1')
    await expect(firstRow).toHaveAttribute('data-state', 'selected')
    await expect(recordOf(listRows(canvasElement), 'e2')).not.toHaveAttribute(
      'data-state',
    )
    await expect(within(firstRow).getByText('Marina Costa')).toBeVisible()
    await expect(
      within(selectionBar(canvasElement) as HTMLElement).getByText(selected),
    ).toBeVisible()
    await expect(
      within(recordOf(listRows(canvasElement), 'e4')).queryByRole('button'),
    ).toBeNull()

    clearReports(args)
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: titleOf('e2') }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      id: 'e2',
      type: 'open',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()

    clearReports(args)
    await chooseLayout(canvasElement, 'gallery')
    await expectLayoutChange(args, 'gallery')
    await waitFor(() =>
      expect(galleryCards(canvasElement)).toHaveLength(entries.length),
    )
    await expect(listRows(canvasElement)).toHaveLength(0)
    await expect(
      within(canvasElement).queryByRole('checkbox'),
    ).not.toBeInTheDocument()
    await expect(selectionBar(canvasElement)).toBeNull()

    clearReports(args)
    const menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitemradio', {
        name: vocabulary.viewLayout.gallery,
      }),
    ).toBeChecked()
    await expect(
      menu.queryByRole('menuitem', {
        name: startsWith(vocabulary.viewSettings.groupBy),
      }),
    ).toBeNull()
    await expect(
      menu.getByRole('menuitem', {
        name: startsWith(vocabulary.viewSettings.sortBy),
      }),
    ).toBeVisible()
    await userEvent.click(
      menu.getByRole('menuitemradio', {
        name: vocabulary.viewLayout.datatable,
      }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expectLayoutChange(args, 'datatable')
    await waitFor(() =>
      expect(tableRows(canvasElement)).toHaveLength(entries.length),
    )
    await expect(selectBox(canvasElement, 'e1')).toBeChecked()
    await expect(galleryCards(canvasElement)).toHaveLength(0)
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
  },
})

export const KeyboardMoveReportsTheNewGroup = meta.story({
  render: ({ onAction, onStateChange }) => (
    <MovingBoard
      defaultState={{ layout: 'list' }}
      locale="pt-BR"
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const legal = areaLabelOf('legal')
    const finance = areaLabelOf('finance')

    await chooseLayout(canvasElement, 'kanban')
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ groupBy: 'area', layout: 'kanban' }),
      { layout: 'kanban', type: 'layout' },
    )
    const legalColumn = await waitFor(() => regionOf(canvasElement, legal))
    await expect(legalColumn.getByText(titleOf('e4'))).toBeVisible()
    await expect(
      legalColumn.queryByRole('button', { name: dragHandleName('e4') }),
    ).toBeNull()

    clearReports(args)
    legalColumn.getByRole('button', { name: dragHandleName('e1') }).focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      groupBy: 'area',
      id: 'e1',
      to: 'finance',
      type: 'move',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        regionOf(canvasElement, finance).getByText(titleOf('e1')),
      ).toBeVisible(),
    )
  },
})

export const ListSelectsOneRowOrAll = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Collection
      catalogs={entryCatalogs}
      defaultState={{ layout: 'list' }}
      definition={boardView}
      parts={boardParts}
      records={entries}
      locale="pt-BR"
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(selectBox(canvasElement, 'e2'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e2'] }),
      { selectedIds: ['e2'], type: 'select' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(recordOf(listRows(canvasElement), 'e2')).toHaveAttribute(
        'data-state',
        'selected',
      ),
    )
    await expect(selectBox(canvasElement, 'e2')).toBeChecked()

    clearReports(args)
    await userEvent.click(selectBox(canvasElement, 'e2'))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { selectedIds: [], type: 'select' },
    )
    await waitFor(() =>
      expect(selectBox(canvasElement, 'e2')).not.toBeChecked(),
    )

    clearReports(args)
    const allIds = entries.map((entry) => entry.id)
    const selectAll = within(canvasElement).getByRole('checkbox', {
      name: vocabulary.collection.selectAll,
    })
    await userEvent.click(selectAll)
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: allIds }),
      { selectedIds: allIds, type: 'select' },
    )
    await waitFor(() => expect(selectBox(canvasElement, 'e8')).toBeChecked())
    await expect(selectAll).toBeChecked()

    clearReports(args)
    await userEvent.click(selectAll)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { selectedIds: [], type: 'select' },
    )
    await waitFor(() =>
      expect(selectBox(canvasElement, 'e8')).not.toBeChecked(),
    )
  },
})

export const CollapsingAListGroupHidesItsRows = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Collection
      catalogs={entryCatalogs}
      defaultState={{ groupBy: 'area', layout: 'list' }}
      definition={boardView}
      parts={boardParts}
      records={entries}
      locale="pt-BR"
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const legal = areaLabelOf('legal')
    await waitFor(() =>
      expect(listGroupLabels(canvasElement)).toEqual(
        entryCatalogs.areas.map((area) => area.label),
      ),
    )
    const legalGroup = regionOf(canvasElement, legal)
    const legalEntries = entries.filter((entry) => entry.area === 'legal')
    await expect(legalEntries.map((entry) => entry.id)).toEqual([
      'e1',
      'e4',
      'e7',
    ])
    for (const entry of legalEntries) {
      await expect(legalGroup.getByText(entry.title)).toBeVisible()
    }
    await expect(legalGroup.getAllByRole('article')).toHaveLength(
      legalEntries.length,
    )

    const menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', {
        name: startsWith(vocabulary.viewSettings.groupBy),
      }),
    ).toBeVisible()
    await closeMenus()

    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: fill(vocabulary.collection.collapseGroup, {
          group: legal,
        }),
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['legal'] }),
      { collapsed: true, groupId: 'legal', type: 'collapseGroup' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(canvasElement).queryByText(titleOf('e1'))).toBeNull(),
    )
    await expect(
      within(canvasElement).getByRole('button', {
        name: fill(vocabulary.collection.expandGroup, { group: legal }),
      }),
    ).toBeVisible()
  },
})

export const DraggingARecordToAnotherDayReschedulesIt = meta.story({
  render: ({ onAction, onStateChange }) => (
    <ReschedulingCalendar
      defaultState={{ layout: 'datatable' }}
      locale="pt-BR"
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await chooseLayout(canvasElement, 'calendar')
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ layout: 'calendar' }),
      { layout: 'calendar', type: 'layout' },
    )
    const chip = await waitFor(() =>
      within(monthCell(canvasElement, 12)).getByText(titleOf('e1')),
    )

    clearReports(args)
    await dragWithPointer(chip, monthCell(canvasElement, 16))

    await waitFor(() => expect(args.onAction).toHaveBeenCalledTimes(1))
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'reschedule',
      payload: expect.objectContaining({
        isAllDay: true,
        recordKey: 'e1',
        sourceStart: dayStart(decemberDay(12)),
        start: dayStart(decemberDay(16)),
      }),
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        within(monthCell(canvasElement, 16)).getByText(titleOf('e1')),
      ).toBeVisible(),
    )
  },
})

export const DisabledActionShowsItsReason = meta.story({
  render: ({ onAction, onStateChange }) => (
    <Inbox
      actionState={({ action }) =>
        action === 'markRead'
          ? { disabled: true, reason: blockedReason }
          : undefined
      }
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const trigger = rowMenu(canvasElement, 'e1')
    if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
    await userEvent.click(trigger)
    const item = await screen.findByRole('menuitem', {
      name: startsWith(entriesView.labels.actions.markRead),
    })
    await expect(item).toHaveAttribute('aria-disabled', 'true')
    await expect(within(item).getByText(blockedReason)).toBeVisible()
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()

    await userEvent.click(selectBox(canvasElement, 'e1'))
    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: vocabulary.collection.selectionActions,
      }),
    )
    const button = bar.getByRole('button', {
      name: entriesView.labels.actions.markRead,
    })
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('title', blockedReason)
  },
})

export const SelectionBarFollowsTheWhenOfEachAction = meta.story({
  render: ({ onAction, onStateChange }) => (
    <PinnedDocuments onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const loose = initialDocuments.find((record) => !record.pinned)
    const pinned = initialDocuments.find((record) => record.pinned)
    if (!loose || !pinned)
      throw new Error('The story needs a pinned and an unpinned record.')
    await userEvent.click(await findCheckbox(canvasElement, loose.title))
    const bar = await findSelectionBar(canvasElement)
    await expect(bar.getByRole('button', { name: 'Desafixar' })).toBeDisabled()
    await userEvent.click(bar.getByRole('button', { name: 'Fixar' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'pin',
      ids: [loose.id],
      type: 'run',
    })

    await userEvent.click(await findCheckbox(canvasElement, loose.title))
    await userEvent.click(await findCheckbox(canvasElement, pinned.title))
    await userEvent.click(
      (await findSelectionBar(canvasElement)).getByRole('button', {
        name: 'Desafixar',
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'unpin',
      ids: [pinned.id],
      type: 'run',
    })
  },
})

export const ExpandingARowShowsItsSubRecords = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const table = await tasksTable(canvasElement)
    await expect(within(table).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(taskRow(table, 'Fechar o orçamento')).queryByRole('button', {
        name: expandLabel('Fechar o orçamento'),
      }),
    ).toBeNull()

    const toggle = within(table).getByRole('button', {
      name: expandLabel('Lançar o site'),
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)

    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'] }),
      { expanded: true, id: 't1', type: 'expand' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(table).getByText('Revisar textos')).toBeVisible(),
    )
    await expect(
      within(table).getByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      within(taskRow(table, 'Revisar textos')).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(taskRow(table, 'Lançar o site')).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')
  },
})

export const TurningOffSubRecordsHidesThem = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ expandedIds: ['t1'] }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const table = await tasksTable(canvasElement)
    await waitFor(() =>
      expect(within(table).getByText('Revisar textos')).toBeVisible(),
    )
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: startsWith(vocabulary.viewSettings.display),
      }),
    )
    const menu = within(await screen.findByRole('menu'))
    const toggle = menu.getByRole('menuitemcheckbox', {
      name: tasksView.texts.showSubRecords,
    })
    await expect(toggle).toBeChecked()
    await userEvent.click(toggle)

    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'], showSubRecords: false }),
      { showSubRecords: false, type: 'showSubRecords' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() =>
      expect(within(table).queryByText('Revisar textos')).toBeNull(),
    )
    await expect(
      within(table).queryByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    ).toBeNull()
  },
})

export const ExpandingARowInTheDataGridReportsIt = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ layout: 'datagrid' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = await waitFor(() =>
      within(canvasElement).getByRole('treegrid', {
        name: tasksView.texts.title,
      }),
    )
    await userEvent.click(
      within(grid).getByRole('button', {
        name: expandLabel('Trocar o fornecedor'),
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t3'] }),
      { expanded: true, id: 't3', type: 'expand' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(grid).getByText('Listar fornecedores')).toBeVisible(),
    )
    await expect(within(grid).getByText('Listar fornecedores')).toBeVisible()
  },
})

export const ExpandingAndCollapsingARowInTheList = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ layout: 'list' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const list = await tasksList(canvasElement)
    await waitFor(() =>
      expect(within(list).getByText('Lançar o site')).toBeVisible(),
    )
    await expect(within(list).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(taskArticle(list, 'Fechar o orçamento')).queryByRole('button', {
        name: expandLabel('Fechar o orçamento'),
      }),
    ).toBeNull()

    const toggle = within(list).getByRole('button', {
      name: expandLabel('Lançar o site'),
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)

    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'] }),
      { expanded: true, id: 't1', type: 'expand' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(list).getByText('Revisar textos')).toBeVisible(),
    )
    await expect(
      within(list).getByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      within(taskArticle(list, 'Revisar textos')).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(taskArticle(list, 'Lançar o site')).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')

    args.onStateChange.mockClear()
    await userEvent.click(
      within(list).getByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: [] }),
      { expanded: false, id: 't1', type: 'expand' },
    )
    await waitFor(() =>
      expect(within(list).queryByText('Revisar textos')).toBeNull(),
    )
  },
})

export const SubRecordCountOpensItsMenu = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ layout: 'kanban' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const card = await waitFor(() =>
      taskArticle(canvasElement, 'Lançar o site'),
    )
    const count = within(card).getByRole('button', {
      name: subRecordsLabel('Lançar o site'),
    })
    await expect(count).toHaveTextContent('1/2')
    await expect(within(card).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(taskArticle(canvasElement, 'Fechar o orçamento')).getByRole(
        'button',
        {
          name: subRecordsLabel('Fechar o orçamento'),
        },
      ),
    ).toHaveTextContent('0/0')

    await userEvent.click(count)
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.getAllByRole('menuitem')).toHaveLength(2)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const CreateDialogReportsTheSubRecord = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ layout: 'kanban' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: tasksView.texts.createSubRecord,
      }),
    )
    const dialog = within(
      await screen.findByRole('dialog', {
        name: tasksView.texts.newSubRecord,
      }),
    )
    await expect(dialog.getByText('Lançar o site')).toBeInTheDocument()
    const submit = dialog.getByRole('button', {
      name: tasksView.texts.createSubRecord,
    })
    await expect(submit).toBeDisabled()
    await userEvent.type(
      dialog.getByRole('textbox', {
        name: tasksView.texts.subRecordTitle,
      }),
      'Testar formulário',
    )
    const assignee = dialog.getByRole('combobox', {
      name: tasksView.labels.columns.assignee,
    })
    await expect(assignee).toHaveTextContent('Ana Lima')
    await userEvent.click(assignee)
    await userEvent.click(
      await screen.findByRole('option', { name: 'Rui Matos' }),
    )
    await waitFor(() => expect(assignee).toHaveTextContent('Rui Matos'))
    await expect(args.onAction).not.toHaveBeenCalled()

    await userEvent.click(submit)
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      parentId: 't1',
      title: 'Testar formulário',
      type: 'createSubRecord',
      values: { assignee: 'Rui Matos' },
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const CancelClosesTheDialogWithoutASubRecord = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ layout: 'kanban' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: tasksView.texts.createSubRecord,
      }),
    )
    const dialog = within(await screen.findByRole('dialog'))
    await userEvent.type(
      dialog.getByRole('textbox', {
        name: tasksView.texts.subRecordTitle,
      }),
      'Rascunho',
    )
    await userEvent.click(
      dialog.getByRole('button', { name: vocabulary.collection.cancel }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
})

export const ChecklistReportsTheCheckAndTheNewSubRecord = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SubRecordTasks
      defaultState={{ layout: 'kanban' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: tasksView.texts.viewSubRecords,
      }),
    )
    const dialog = within(
      await screen.findByRole('dialog', { name: 'Lançar o site' }),
    )
    const checklist = within(
      dialog.getByRole('region', {
        name: subRecordsLabel('Lançar o site'),
      }),
    )
    await expect(
      checklist.getByRole('checkbox', { name: 'Revisar textos' }),
    ).toBeChecked()
    await waitFor(() =>
      expect(
        checklist.getByPlaceholderText(tasksView.texts.addSubRecord),
      ).toBeVisible(),
    )
    const pending = checklist.getByRole('checkbox', {
      name: 'Publicar páginas',
    })
    await expect(pending).not.toBeChecked()
    await userEvent.click(pending)

    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'done',
      id: 't1-2',
      type: 'edit',
      value: true,
    })

    args.onAction.mockClear()
    await userEvent.type(
      checklist.getByPlaceholderText(tasksView.texts.addSubRecord),
      'Avisar o time{Enter}',
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      completed: false,
      parentId: 't1',
      title: 'Avisar o time',
      type: 'createSubRecord',
    })
    await expect(screen.getByRole('dialog')).toBeVisible()
    await expect(args.onStateChange).not.toHaveBeenCalled()
    const [close] = dialog.getAllByRole('button', {
      name: vocabulary.collection.close,
    })
    await userEvent.click(close)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const HeaderClickReportsOneSort = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SortableCampaigns onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const table = await campaignsTable(canvasElement)
    const { name, spend } = campaignsView.labels.columns
    await expect(headerOf(table, spend)).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    await expect(headerOf(table, name)).not.toHaveAttribute('aria-sort')
    await expect(
      within(table).queryByRole('columnheader', {
        name: campaignsView.labels.columns.channel,
      }),
    ).not.toBeNull()

    await userEvent.click(
      within(headerOf(table, name)).getByRole('button', { name }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'name' },
      }),
      { sort: { direction: 'asc', id: 'name' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(headerOf(table, name)).toHaveAttribute('aria-sort', 'ascending'),
    )
    await expect(headerOf(table, spend)).not.toHaveAttribute('aria-sort')
    await expect(firstCampaign(table)).toContain('Aniversário da marca')
  },
})

export const SortedHeaderFlipsTheDirection = meta.story({
  render: ({ onAction, onStateChange }) => (
    <SortableCampaigns onAction={onAction} onStateChange={onStateChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const table = await campaignsTable(canvasElement)
    const { spend } = campaignsView.labels.columns
    await expect(firstCampaign(table)).toContain('Black Friday')
    await userEvent.click(
      within(headerOf(table, spend)).getByRole('button', {
        name: spend,
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'spend' } }),
      { sort: { direction: 'asc', id: 'spend' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(headerOf(table, spend)).toHaveAttribute('aria-sort', 'ascending'),
    )
    await expect(firstCampaign(table)).toContain('Carrinho abandonado')
  },
})
