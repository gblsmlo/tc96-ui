import type { Meta, StoryObj } from '@storybook/react-vite'
import { MenuItem } from '@tc96/ui/menu'
import {
  CollectionToolbar,
  defineViewSwitcher,
  ViewSwitcher,
  ViewSwitcherCreate,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
  ViewSwitcherSearch,
} from '@tc96/ui/patterns'
import type { ReactNode } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { IconSlot, Slot } from '../../test-utils/anatomy-slot'
import { metaComponent } from '../../test-utils/meta-component'
import { ViewSwitcherCanvas } from './view-switcher-canvas.tsx'
import {
  type ViewSwitcherControls,
  viewSwitcherControlArgs,
  viewSwitcherControlArgTypes,
} from './view-switcher-controls.ts'
import {
  ComposedViewSwitcher,
  FavoritesAboveLayout,
} from './view-switcher-layouts.tsx'
import type { SwitcherVariantName } from './view-switcher-variants.ts'

const meta = {
  args: viewSwitcherControlArgs,
  argTypes: viewSwitcherControlArgTypes,
  component: metaComponent(ViewSwitcher),
  decorators: [ViewSwitcherCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedViewSwitcher {...args} />,
  subcomponents: {
    ViewSwitcherCreate,
    ViewSwitcherItem,
    ViewSwitcherItems,
    ViewSwitcherMenu,
    ViewSwitcherSearch,
  },
  title: 'Patterns/ViewSwitcher',
} satisfies Meta<ViewSwitcherControls>

export default meta

type Story = StoryObj<ViewSwitcherControls>

export const Default: Story = {}

export const FavoritesAbove: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The two groups of the schema: Favoritos first, under its own visible label (`showLabel`), then the other views after a separator. For a list long enough that the user pins the views they return to.',
      },
    },
  },
  render: () => <FavoritesAboveLayout {...viewSwitcherControlArgs} />,
}

const describe = (story: string) => ({ docs: { description: { story } } })

export const ManagedViews: Story = {
  parameters: describe(
    'The saved views of a contact list, on the [Default](?path=/story/patterns-viewswitcher--default) layout: the popover searches the views, each view has its options menu (duplicate, and delete while more than one view is left) and Criar nova view adds one.',
  ),
  render: () => (
    <ComposedViewSwitcher {...viewSwitcherControlArgs} create options search />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Pessoas contatadas recentemente',
      }),
    ).toBeVisible()
  },
}

export const FavoriteViews: Story = {
  parameters: describe(
    'A contact list with two pinned views, on the [Favorites Above](?path=/story/patterns-viewswitcher--favorites-above) layout: the trigger is the `default` variant, and Favoritos holds Todas as pessoas and Aguardando retorno above the rest.',
  ),
  render: () => <FavoritesAboveLayout {...viewSwitcherControlArgs} options />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Todas as pessoas' }),
    ).toBeVisible()
  },
}

export const RegionalView: Story = {
  parameters: describe(
    'A view with a long name in a narrow column, on the [Default](?path=/story/patterns-viewswitcher--default) layout: the trigger truncates the name instead of growing past its column.',
  ),
  render: () => (
    <ComposedViewSwitcher
      {...viewSwitcherControlArgs}
      narrow
      views={[
        {
          id: 'regional',
          label:
            'Pessoas contatadas recentemente pela equipe comercial da região sul',
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Pessoas contatadas recentemente pela equipe comercial da região sul',
      }),
    ).toBeVisible()
  },
}

export const SavedViewsLoading: Story = {
  parameters: describe(
    'The saved views still loading, on the [Default](?path=/story/patterns-viewswitcher--default) layout: Todas as pessoas, the view the screen already knows, stays selectable above the skeleton rows.',
  ),
  render: () => (
    <ComposedViewSwitcher
      {...viewSwitcherControlArgs}
      initialSelectedId="all"
      loading
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Todas as pessoas' }),
    )
    const dialog = await screen.findByRole('dialog', {
      name: 'Todas as pessoas',
    })
    await expect(
      within(dialog).getByRole('group', { name: 'Views' }),
    ).toHaveAttribute('aria-busy', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const Anatomy: Story = {
  render: () => (
    <ViewSwitcherMenu icon={<IconSlot />} label="ViewSwitcherMenu">
      <Slot name="children" />
    </ViewSwitcherMenu>
  ),
}

const onSearch = fn((_value: string) => {})
const onSelect = fn()
const onOption = fn()
const onCreate = fn()

const longLabel =
  'Pessoas contatadas recentemente pela equipe comercial da região sul'

const menu = (
  children: ReactNode,
  label = 'Todas as pessoas',
  variant?: SwitcherVariantName,
) => (
  <CollectionToolbar
    left={
      <ViewSwitcherMenu
        icon={<i data-testid="icon" />}
        label={label}
        variant={variant}
      >
        {children}
      </ViewSwitcherMenu>
    }
  />
)

const open = async (canvasElement: HTMLElement, name = 'Todas as pessoas') => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  const dialog = await screen.findByRole('dialog', { name })
  await waitFor(() => expect(dialog).toBeVisible())
  return dialog
}

const expectClosed = async () => {
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

const closeDialog = async () => {
  await userEvent.keyboard('{Escape}')
  await expectClosed()
}

export const OpensLabelledDialogNotMenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<span>Conteúdo</span>),
  play: async ({ canvasElement }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await expect(within(canvasElement).getByTestId('icon')).toBeInTheDocument()
    const dialog = await open(canvasElement)
    await expect(dialog).toHaveTextContent('Conteúdo')
    await expect(screen.queryByRole('menu')).toBeNull()
    await closeDialog()
  },
}

export const KeyboardOpensTheDialogAndEscapeClosesIt: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<span>Conteúdo</span>),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Todas as pessoas',
    })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', {
      name: 'Todas as pessoas',
    })
    await waitFor(() => expect(dialog).toBeVisible())

    await closeDialog()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const NoIconWrapperWithoutIcon: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      left={
        <ViewSwitcherMenu label="Sem ícone">
          <span>Conteúdo</span>
        </ViewSwitcherMenu>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Sem ícone',
    })
    await expect(trigger.querySelectorAll('svg')).toHaveLength(1)
    await expect(trigger.querySelector('.shrink-0:not(svg)')).toBeNull()
  },
}

const triggerOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', {
    name: 'Todas as pessoas',
  })

export const TriggerIsSecondaryByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<span>Conteúdo</span>),
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement)
    await expect(trigger).toHaveClass(
      'bg-secondary',
      'text-secondary-foreground',
    )
    await expect(trigger).not.toHaveClass('hover:bg-accent')
  },
}

export const GhostVariantLeavesTheTriggerWithoutFill: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<span>Conteúdo</span>, 'Todas as pessoas', 'ghost'),
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement)
    await expect(trigger).toHaveClass('hover:bg-accent')
    await expect(trigger).not.toHaveClass('bg-secondary')
  },
}

export const TruncatesLongLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<span>Conteúdo</span>, 'Um nome muito longo de view'),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement)
        .getByRole('button', { name: 'Um nome muito longo de view' })
        .querySelector('.truncate'),
    ).not.toBeNull()
  },
}

export const TruncatesLongItemLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem label={longLabel} onSelect={onSelect} selected />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog
        .getByRole('button', { name: longLabel })
        .querySelector('.truncate'),
    ).not.toBeNull()
    await closeDialog()
  },
}

export const SearchDefaultLabelAndPlaceholder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<ViewSwitcherSearch onValueChange={onSearch} value="" />),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('searchbox', { name: 'Buscar views' }),
    ).toHaveAttribute('placeholder', 'Buscar views...')
    await closeDialog()
  },
}

export const SearchCustomLabelAndPlaceholder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherSearch
        label="Procurar"
        onValueChange={onSearch}
        placeholder="Procurar..."
        value=""
      />,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('searchbox', { name: 'Procurar' }),
    ).toHaveAttribute('placeholder', 'Procurar...')
    await closeDialog()
  },
}

export const SearchReportsTypedValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<ViewSwitcherSearch onValueChange={onSearch} value="" />),
  play: async ({ canvasElement }) => {
    onSearch.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.click(dialog.getByRole('searchbox'))
    await userEvent.paste('retorno')
    await expect(onSearch).toHaveBeenCalledWith('retorno')
    await closeDialog()
  },
}

export const ItemsGroupedAsViewsByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem label="A" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('group', { name: 'Views' })).toBeVisible()
    await closeDialog()
  },
}

export const ItemsCustomGroupLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems label="Favoritos">
        <ViewSwitcherItem label="A" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('group', { name: 'Favoritos' })).toBeVisible()
    await closeDialog()
  },
}

export const ItemIconIsOptional: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          icon={<i data-testid="item-icon" />}
          label="Com ícone"
          onSelect={onSelect}
        />
        <ViewSwitcherItem label="Sem ícone" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const withIcon = dialog.getByRole('button', { name: 'Com ícone' })
    const withoutIcon = dialog.getByRole('button', { name: 'Sem ícone' })
    await expect(within(withIcon).getByTestId('item-icon')).toBeInTheDocument()
    await expect(withIcon.querySelector('.shrink-0')).not.toBeNull()
    await expect(withoutIcon.querySelector('.shrink-0')).toBeNull()
    await closeDialog()
  },
}

export const MarksOnlySelectedItemAsCurrent: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem label="Recentes" onSelect={onSelect} selected />
        <ViewSwitcherItem label="Todas" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement)
    const popover = within(dialog)
    const current = popover.getByRole('button', { name: 'Recentes' })
    const other = popover.getByRole('button', { name: 'Todas' })
    await expect(current).toHaveAttribute('aria-current', 'true')
    await expect(other).not.toHaveAttribute('aria-current')
    await expect(
      current.closest('[data-slot="view-switcher-item"]'),
    ).toHaveAttribute('data-selected')
    await expect(
      other.closest('[data-slot="view-switcher-item"]'),
    ).not.toHaveAttribute('data-selected')
    await expect(dialog.querySelectorAll('[data-selected]')).toHaveLength(1)
    await closeDialog()
  },
}

const countOf = (button: HTMLElement) =>
  button.querySelector<HTMLElement>('[data-slot="view-switcher-item-count"]')

export const CountSitsAtTheEndOfTheRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          count={3}
          label="Minha fila"
          onSelect={onSelect}
          options={<MenuItem>Duplicar</MenuItem>}
        />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const item = dialog.getByRole('button', { name: 'Minha fila' })
    const count = countOf(item)
    if (!count) throw new Error('count not rendered')
    await expect(count).toHaveTextContent('3')
    await expect(count).toHaveAttribute('aria-hidden', 'true')
    await expect(count).toHaveClass(
      'ms-auto',
      'text-muted-foreground',
      'tabular-nums',
    )
    await expect(item.lastElementChild).toBe(count)
    const options = dialog.getByRole('button', { name: 'Opções de Minha fila' })
    await expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(
      options.getBoundingClientRect().left,
    )
    await closeDialog()
  },
}

export const ZeroIsACountAndUndefinedIsNone: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem count={0} label="Vencidos" onSelect={onSelect} />
        <ViewSwitcherItem label="Todos" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const zero = countOf(dialog.getByRole('button', { name: 'Vencidos' }))
    await expect(zero).not.toBeNull()
    await expect(zero).toHaveTextContent('0')
    await expect(
      countOf(dialog.getByRole('button', { name: 'Todos' })),
    ).toBeNull()
    await closeDialog()
  },
}

export const AriaLabelNamesTheItemWithItsCount: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          aria-label="Minha fila, 3 prazos"
          count={3}
          label="Minha fila"
          onSelect={onSelect}
          options={<MenuItem>Duplicar</MenuItem>}
        />
        <ViewSwitcherItem count={8} label="Equipe" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('button', { name: 'Minha fila, 3 prazos' }),
    ).toBeVisible()
    await expect(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    ).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Equipe' })).toBeVisible()
    await closeDialog()
  },
}

export const CountStaysWhenTheLabelTruncates: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem count={1284} label={longLabel} onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const item = dialog.getByRole('button', { name: longLabel })
    const label = item.querySelector<HTMLElement>('.truncate')
    const count = countOf(item)
    if (!label || !count) throw new Error('label or count not rendered')
    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth)
    await expect(count).toBeVisible()
    await expect(count.scrollWidth).toBeLessThanOrEqual(count.clientWidth)
    await expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(
      item.getBoundingClientRect().right,
    )
    await closeDialog()
  },
}

export const SelectingItemCallsOnSelectAndCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem label="Todas" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    onSelect.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.click(dialog.getByRole('button', { name: 'Todas' }))
    await expect(onSelect).toHaveBeenCalledTimes(1)
    await expectClosed()
  },
}

export const NoOptionsButtonWithoutOptions: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem label="Todas" onSelect={onSelect} />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.queryByRole('button', { name: 'Opções de Todas' }),
    ).toBeNull()
    await closeDialog()
  },
}

export const OptionsButtonNamedAfterView: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          label="Todas"
          onSelect={onSelect}
          options={<MenuItem>Duplicar</MenuItem>}
        />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('button', { name: 'Opções de Todas' }),
    ).toBeVisible()
    await closeDialog()
  },
}

export const OptionsCustomLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          label="Todas"
          onSelect={onSelect}
          options={<MenuItem>Duplicar</MenuItem>}
          optionsLabel="Mais ações"
        />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('button', { name: 'Mais ações' }),
    ).toBeVisible()
    await closeDialog()
  },
}

export const OptionsOpenAsMenuNextToPopover: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          label="Todas"
          onSelect={onSelect}
          options={<MenuItem>Duplicar</MenuItem>}
        />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Todas' }),
    )
    await expect(
      await screen.findByRole('menuitem', { name: 'Duplicar' }),
    ).toBeVisible()
    await expect(screen.getByRole('dialog')).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await closeDialog()
  },
}

export const UsingOptionRunsItAndCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems>
        <ViewSwitcherItem
          label="Todas"
          onSelect={onSelect}
          options={<MenuItem onClick={onOption}>Duplicar</MenuItem>}
        />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    onOption.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Todas' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Duplicar' }),
    )
    await expect(onOption).toHaveBeenCalledTimes(1)
    await expectClosed()
  },
}

export const CreateDefaultLabelCallsOnClickAndCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<ViewSwitcherCreate onClick={onCreate} />),
  play: async ({ canvasElement }) => {
    onCreate.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Criar nova view' }),
    )
    await expect(onCreate).toHaveBeenCalledTimes(1)
    await expectClosed()
  },
}

export const CreateCustomLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => menu(<ViewSwitcherCreate label="Nova" onClick={onCreate} />),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('button', { name: 'Nova' })).toBeVisible()
    await closeDialog()
  },
}

export const LoadingMarksTheListBusyWithSkeletonRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems loading>
        <ViewSwitcherItem label="Todas" onSelect={onSelect} selected />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const items = dialog.getByRole('group', { name: 'Views' })
    await expect(items).toHaveAttribute('aria-busy', 'true')
    const skeletonRows = items.querySelectorAll(':scope > [aria-hidden="true"]')
    await expect(skeletonRows).toHaveLength(3)
    for (const row of skeletonRows) {
      await expect(row.querySelector('[data-slot="skeleton"]')).not.toBeNull()
    }
    await closeDialog()
  },
}

export const LoadingItemCountSetsTheRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems loading loadingItemCount={5}>
        <ViewSwitcherItem label="Todas" onSelect={onSelect} selected />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const items = dialog.getByRole('group', { name: 'Views' })
    await expect(
      items.querySelectorAll(':scope > [aria-hidden="true"]'),
    ).toHaveLength(5)
    await closeDialog()
  },
}

export const LoadingKeepsTheKnownViewSelectable: Story = {
  tags: ['!dev', '!autodocs'],
  render: () =>
    menu(
      <ViewSwitcherItems loading>
        <ViewSwitcherItem label="Todas" onSelect={onSelect} selected />
      </ViewSwitcherItems>,
    ),
  play: async ({ canvasElement }) => {
    onSelect.mockClear()
    const dialog = within(await open(canvasElement))
    const items = within(dialog.getByRole('group', { name: 'Views' }))
    const known = items.getByRole('button', { name: 'Todas' })
    await expect(items.getAllByRole('button')).toEqual([known])
    await expect(known).toHaveAttribute('aria-current', 'true')

    await userEvent.click(known)
    await expect(onSelect).toHaveBeenCalledTimes(1)
    await expectClosed()
  },
}

const savedGroupSchema = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [
        { id: 'all', label: 'Todas' },
        { id: 'team', label: 'Equipe' },
      ],
    },
    {
      actions: ['rename', 'duplicate', 'delete', 'update'],
      id: 'saved',
      label: 'Salvas',
      showLabel: true,
    },
  ],
  labels: { empty: 'Nada encontrado' },
  search: { label: 'Buscar', minViews: 0 },
})

const savedFixture = [{ id: 'mine', label: 'Minha fila' }]

const onSchemaChange = fn()
const onSchemaRename = fn()
const onSchemaDelete = fn()
const onSchemaUpdate = fn()

export const SchemaSelectionNamesTheTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      onValueChange={onSchemaChange}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onSchemaChange.mockClear()
    const dialog = within(await open(canvasElement, 'Todas'))
    await expect(dialog.getByRole('button', { name: 'Todas' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await expect(
      dialog.queryByRole('button', { name: 'Criar nova view' }),
    ).toBeNull()
    await userEvent.click(dialog.getByRole('button', { name: 'Minha fila' }))
    await expect(onSchemaChange).toHaveBeenCalledWith('mine', {
      group: 'saved',
      reason: 'select',
    })
    await expectClosed()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Minha fila' }),
    ).toBeVisible()
  },
}

export const SchemaSearchFiltersEveryGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher schema={savedGroupSchema} views={{ saved: savedFixture }} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, 'Todas'))
    await userEvent.click(dialog.getByRole('searchbox', { name: 'Buscar' }))
    await userEvent.paste('FILA')
    await waitFor(() =>
      expect(dialog.queryByRole('button', { name: 'Equipe' })).toBeNull(),
    )
    await expect(
      dialog.getByRole('button', { name: 'Minha fila' }),
    ).toBeVisible()
    await userEvent.paste('zzz')
    await expect(await dialog.findByText('Nada encontrado')).toBeVisible()
    await expect(dialog.queryByRole('group')).toBeNull()
    await closeDialog()
  },
}

export const SchemaSearchKeepsAFixedGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      schema={defineViewSwitcher({
        ...savedGroupSchema,
        groups: [
          { ...savedGroupSchema.groups[0], searchable: false },
          savedGroupSchema.groups[1],
        ],
      })}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, 'Todas'))
    await userEvent.click(dialog.getByRole('searchbox', { name: 'Buscar' }))
    await userEvent.paste('zzz')
    await waitFor(() =>
      expect(dialog.queryByRole('button', { name: 'Minha fila' })).toBeNull(),
    )
    await expect(dialog.getByRole('button', { name: 'Equipe' })).toBeVisible()
    await expect(dialog.queryByText('Nada encontrado')).toBeNull()
    await closeDialog()
  },
}

export const SchemaSearchWaitsForMinViews: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      schema={defineViewSwitcher({
        ...savedGroupSchema,
        search: { minViews: 4 },
      })}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, 'Todas'))
    await expect(dialog.queryByRole('searchbox')).toBeNull()
    await closeDialog()
  },
}

export const SchemaActionRunsWithTheViewAndCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      onDelete={onSchemaDelete}
      onDuplicate={fn()}
      onRename={onSchemaRename}
      pending
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onSchemaRename.mockClear()
    const dialog = within(await open(canvasElement, 'Todas'))
    await expect(
      dialog.queryByRole('button', { name: 'Opções de Todas' }),
    ).toBeNull()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual(['Renomear', 'Duplicar', 'Excluir'])
    await expect(menu.getByRole('separator')).toBeInTheDocument()
    await expect(
      menu.getByRole('menuitem', { name: 'Duplicar' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(menu.getByRole('menuitem', { name: 'Renomear' }))
    await expect(onSchemaRename).toHaveBeenCalledWith('mine', {
      group: 'saved',
    })
    await expectClosed()
  },
}

export const SchemaActionShowsOnlyWithItsHandler: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      onDelete={onSchemaDelete}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onSchemaDelete.mockClear()
    const dialog = within(await open(canvasElement, 'Todas'))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual(['Excluir'])
    await expect(menu.queryByRole('separator')).toBeNull()
    await userEvent.click(menu.getByRole('menuitem', { name: 'Excluir' }))
    await expect(onSchemaDelete).toHaveBeenCalledWith('mine', {
      group: 'saved',
    })
    await expectClosed()
  },
}

export const SchemaLoadingGroupIsBusyUnderItsLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher loading={{ saved: true }} schema={savedGroupSchema} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, 'Todas'))
    const saved = dialog.getByRole('group', { name: 'Salvas' })
    await expect(saved).toHaveAttribute('aria-busy', 'true')
    await expect(
      saved.querySelector('[data-slot="view-switcher-group-label"]'),
    ).toHaveTextContent('Salvas')
    await expect(
      dialog.getByRole('group', { name: 'Views' }),
    ).not.toHaveAttribute('aria-busy')
    await closeDialog()
  },
}

export const SchemaCountNamesTheRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      counts={{ all: 3 }}
      formatCountLabel={(label, count) => `${label}, ${count} pessoas`}
      onCreate={onCreate}
      schema={savedGroupSchema}
    />
  ),
  play: async ({ canvasElement }) => {
    onCreate.mockClear()
    const dialog = within(await open(canvasElement, 'Todas'))
    await expect(
      dialog.getByRole('button', { name: 'Todas, 3 pessoas' }),
    ).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Equipe' })).toBeVisible()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Criar nova view' }),
    )
    await expect(onCreate).toHaveBeenCalledTimes(1)
    await expectClosed()
  },
}

const formatModified = (label: string, modified: boolean) =>
  modified ? `${label} (modificada)` : label

export const SchemaUpdateSitsBeforeCreate: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      formatTriggerLabel={formatModified}
      formatUpdateLabel={(label) => `Atualizar “${label}”`}
      modified
      onCreate={onCreate}
      onUpdate={onSchemaUpdate}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onSchemaUpdate.mockClear()
    const dialog = await open(canvasElement, 'Minha fila (modificada)')
    const actions = [
      ...dialog.querySelectorAll<HTMLElement>(
        '[data-slot="view-switcher-update"], [data-slot="view-switcher-create"]',
      ),
    ].map((element) => element.textContent)
    await expect(actions).toEqual(['Atualizar “Minha fila”', 'Criar nova view'])
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Atualizar “Minha fila”' }),
    )
    await expect(onSchemaUpdate).toHaveBeenCalledWith('mine', {
      group: 'saved',
    })
    await expectClosed()
  },
}

export const SchemaUpdateNeedsItsGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ViewSwitcher
      defaultValue="all"
      formatTriggerLabel={formatModified}
      modified
      onUpdate={onSchemaUpdate}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement, 'Todas (modificada)')
    await expect(
      dialog.querySelector('[data-slot="view-switcher-update"]'),
    ).toBeNull()
    await closeDialog()
  },
}
