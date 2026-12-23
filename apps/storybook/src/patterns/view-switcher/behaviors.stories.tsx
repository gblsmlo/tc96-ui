import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  defineViewSwitcher,
  ViewSwitcher,
  ViewSwitcherCreate,
  type ViewSwitcherIconMap,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
  ViewSwitcherSearch,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { ViewSwitcherCanvas } from './view-switcher-canvas.tsx'
import {
  type ViewSwitcherControls,
  viewSwitcherControlArgs,
  viewSwitcherControlArgTypes,
} from './view-switcher-controls.ts'
import { ComposedViewSwitcher } from './view-switcher-layouts.tsx'
import {
  viewSwitcherLabelsPtBr,
  viewSwitcherSearchPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: viewSwitcherControlArgs,
  argTypes: viewSwitcherControlArgTypes,
  component: ViewSwitcher as unknown as ComponentType<ViewSwitcherControls>,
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
  tags: ['!autodocs'],
  title: 'Patterns/ViewSwitcher/Behaviors',
} satisfies Meta<ViewSwitcherControls>

export default meta

type Story = StoryObj<typeof meta>

const onChange = fn()
const onAction = fn()
const onCreate = fn()

const noop = () => undefined

const longLabel =
  'Pessoas contatadas recentemente pela equipe comercial da região sul'

const TestIcon = () => <i data-testid="icon" />

const testIcons: ViewSwitcherIconMap = { testIcon: TestIcon }

const savedGroupSchema = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [
        { icon: 'testIcon', id: 'all', label: 'Todas' },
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
  labels: { ...viewSwitcherLabelsPtBr, empty: 'Nada encontrado' },
  search: { label: 'Procurar', minViews: 0, placeholder: 'Procurar...' },
})

const longViewSchema = defineViewSwitcher({
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [{ id: 'regional', label: longLabel }],
    },
  ],
})

const labelledSchema = defineViewSwitcher({
  ...savedGroupSchema,
  labels: {
    ...savedGroupSchema.labels,
    modified: '{label} (alterada)',
    update: 'Atualizar “{label}”',
  },
})

const savedFixture = [{ id: 'mine', label: 'Minha fila' }]

const open = async (canvasElement: HTMLElement, name = 'Todas') => {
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

const triggerOf = (canvasElement: HTMLElement, name = 'Todas') =>
  within(canvasElement).getByRole('button', { name })

const countOf = (button: HTMLElement) =>
  button.querySelector<HTMLElement>('[data-slot="view-switcher-item-count"]')

export const OpensDialog: Story = {
  render: () => <ViewSwitcher icons={testIcons} schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await expect(within(canvasElement).getByTestId('icon')).toBeInTheDocument()
    const dialog = await open(canvasElement)
    await expect(dialog).toHaveTextContent('Equipe')
    await expect(screen.queryByRole('menu')).toBeNull()
    await closeDialog()
  },
}

export const KeyboardOpens: Story = {
  render: () => <ViewSwitcher schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement)
    await userEvent.tab()
    await expect(trigger).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', { name: 'Todas' })
    await waitFor(() => expect(dialog).toBeVisible())

    await closeDialog()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const NoIconWrapper: Story = {
  render: () => (
    <ViewSwitcherMenu label="Sem ícone">
      <span>Conteúdo</span>
    </ViewSwitcherMenu>
  ),
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement, 'Sem ícone')
    await expect(trigger.querySelectorAll('svg')).toHaveLength(1)
    await expect(trigger.querySelector('.shrink-0:not(svg)')).toBeNull()
  },
}

export const DefaultVariant: Story = {
  render: () => <ViewSwitcher schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement)
    await expect(trigger).toHaveClass(
      'bg-secondary',
      'text-secondary-foreground',
    )
    await expect(trigger).not.toHaveClass('hover:bg-accent')
  },
}

export const SearchDefaults: Story = {
  render: () => (
    <ViewSwitcher
      schema={defineViewSwitcher({ ...savedGroupSchema, search: {} })}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('searchbox', { name: 'Search views' }),
    ).toHaveAttribute('placeholder', 'Search views...')
    await closeDialog()
  },
}

const onSearch = fn()

export const SearchReports: Story = {
  render: () => (
    <ViewSwitcherMenu label="Todas">
      <ViewSwitcherSearch
        {...viewSwitcherSearchPtBr}
        onValueChange={onSearch}
        value=""
      />
    </ViewSwitcherMenu>
  ),
  play: async ({ canvasElement }) => {
    onSearch.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.type(
      dialog.getByRole('searchbox', { name: 'Buscar views' }),
      'a',
    )
    await expect(onSearch).toHaveBeenCalledWith('a')
    await closeDialog()
  },
}

export const SearchTexts: Story = {
  render: () => <ViewSwitcher schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('searchbox', { name: 'Procurar' }),
    ).toHaveAttribute('placeholder', 'Procurar...')
    await closeDialog()
  },
}

export const SearchFilters: Story = {
  render: () => (
    <ViewSwitcher schema={savedGroupSchema} views={{ saved: savedFixture }} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await userEvent.click(dialog.getByRole('searchbox', { name: 'Procurar' }))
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

export const SearchKeepsFixedGroup: Story = {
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
    const dialog = within(await open(canvasElement))
    await userEvent.click(dialog.getByRole('searchbox', { name: 'Procurar' }))
    await userEvent.paste('zzz')
    await waitFor(() =>
      expect(dialog.queryByRole('button', { name: 'Minha fila' })).toBeNull(),
    )
    await expect(dialog.getByRole('button', { name: 'Equipe' })).toBeVisible()
    await expect(dialog.queryByText('Nada encontrado')).toBeNull()
    await closeDialog()
  },
}

export const SearchMinViews: Story = {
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
    const dialog = within(await open(canvasElement))
    await expect(dialog.queryByRole('searchbox')).toBeNull()
    await closeDialog()
  },
}

export const GroupLabels: Story = {
  render: () => (
    <ViewSwitcher schema={savedGroupSchema} views={{ saved: savedFixture }} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement)
    const popover = within(dialog)
    await expect(popover.getByRole('group', { name: 'Views' })).toBeVisible()
    await expect(popover.getByRole('group', { name: 'Salvas' })).toBeVisible()
    const headings = dialog.querySelectorAll(
      '[data-slot="view-switcher-group-label"]',
    )
    await expect(headings).toHaveLength(1)
    await expect(headings[0]).toHaveTextContent('Salvas')
    await closeDialog()
  },
}

export const ItemsDefaultLabel: Story = {
  render: () => (
    <ViewSwitcherMenu label="Todas">
      <ViewSwitcherItems>
        <ViewSwitcherItem label="A" onSelect={noop} />
      </ViewSwitcherItems>
    </ViewSwitcherMenu>
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('group', { name: 'Views' })).toBeVisible()
    await closeDialog()
  },
}

export const ItemIcon: Story = {
  render: () => <ViewSwitcher icons={testIcons} schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const withIcon = dialog.getByRole('button', { name: 'Todas' })
    const withoutIcon = dialog.getByRole('button', { name: 'Equipe' })
    await expect(within(withIcon).getByTestId('icon')).toBeInTheDocument()
    await expect(withIcon.querySelector('.shrink-0')).not.toBeNull()
    await expect(withoutIcon.querySelector('.shrink-0')).toBeNull()
    await closeDialog()
  },
}

export const MarksCurrent: Story = {
  render: () => (
    <ViewSwitcher schema={savedGroupSchema} views={{ saved: savedFixture }} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement)
    const popover = within(dialog)
    const current = popover.getByRole('button', { name: 'Todas' })
    const other = popover.getByRole('button', { name: 'Equipe' })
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

export const Selects: Story = {
  render: () => (
    <ViewSwitcher
      onValueChange={onChange}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onChange.mockClear()
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('button', { name: 'Todas' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await userEvent.click(dialog.getByRole('button', { name: 'Minha fila' }))
    await expect(onChange).toHaveBeenCalledTimes(1)
    await expect(onChange).toHaveBeenCalledWith('mine', {
      group: 'saved',
      reason: 'select',
    })
    await expectClosed()
    await expect(triggerOf(canvasElement, 'Minha fila')).toBeVisible()
  },
}

export const CountAtEnd: Story = {
  render: () => (
    <ViewSwitcher
      counts={{ mine: 3 }}
      onAction={onAction}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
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

export const ZeroCount: Story = {
  render: () => <ViewSwitcher counts={{ all: 0 }} schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const zero = countOf(dialog.getByRole('button', { name: 'Todas' }))
    await expect(zero).not.toBeNull()
    await expect(zero).toHaveTextContent('0')
    await expect(
      countOf(dialog.getByRole('button', { name: 'Equipe' })),
    ).toBeNull()
    await closeDialog()
  },
}

export const CountLabel: Story = {
  render: () => (
    <ViewSwitcher
      counts={{ all: 3, mine: 5 }}
      formatCountLabel={(label, count) => `${label}, ${count} pessoas`}
      onAction={onAction}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('button', { name: 'Todas, 3 pessoas' }),
    ).toBeVisible()
    await expect(
      dialog.getByRole('button', { name: 'Minha fila, 5 pessoas' }),
    ).toBeVisible()
    await expect(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    ).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Equipe' })).toBeVisible()
    await closeDialog()
  },
}

export const CountWithoutFormat: Story = {
  render: () => <ViewSwitcher counts={{ all: 3 }} schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('button', { name: 'Todas' })).toBeVisible()
    await closeDialog()
  },
}

export const CountSurvivesTruncation: Story = {
  render: () => (
    <ViewSwitcher counts={{ regional: 1284 }} schema={longViewSchema} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, longLabel))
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

export const NoOnAction: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement, 'Minha fila')
    await expect(
      within(dialog).queryByRole('button', { name: /^Opções de/ }),
    ).toBeNull()
    await expect(
      dialog.querySelector('[data-slot="view-switcher-update"]'),
    ).toBeNull()
    await closeDialog()
  },
}

export const OptionsName: Story = {
  render: () => (
    <ViewSwitcher
      onAction={onAction}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    ).toBeVisible()
    await expect(
      dialog.queryByRole('button', { name: 'Opções de Todas' }),
    ).toBeNull()
    await closeDialog()
  },
}

export const OptionsLabel: Story = {
  render: () => (
    <ViewSwitcher
      onAction={onAction}
      schema={defineViewSwitcher({
        ...savedGroupSchema,
        labels: { options: 'Ações de {label}' },
      })}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('button', { name: 'Ações de Minha fila' }),
    ).toBeVisible()
    await closeDialog()
  },
}

export const OptionsMenu: Story = {
  render: () => (
    <ViewSwitcher
      onAction={onAction}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    await expect(
      await screen.findByRole('menuitem', { name: 'Renomear' }),
    ).toBeVisible()
    await expect(screen.getByRole('dialog')).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await closeDialog()
  },
}

export const ActionRuns: Story = {
  render: () => (
    <ViewSwitcher
      onAction={onAction}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual(['Renomear', 'Duplicar', 'Excluir'])
    await expect(menu.getByRole('separator')).toBeInTheDocument()
    await userEvent.click(menu.getByRole('menuitem', { name: 'Renomear' }))
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith('mine', {
      action: 'rename',
      group: 'saved',
    })
    await expectClosed()
  },
}

export const ActionLeftOut: Story = {
  render: () => (
    <ViewSwitcher
      onAction={onAction}
      schema={defineViewSwitcher({
        ...savedGroupSchema,
        groups: [
          savedGroupSchema.groups[0],
          { ...savedGroupSchema.groups[1], actions: ['delete'] },
        ],
      })}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = within(await open(canvasElement))
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual(['Excluir'])
    await expect(menu.queryByRole('separator')).toBeNull()
    await userEvent.click(menu.getByRole('menuitem', { name: 'Excluir' }))
    await expect(onAction).toHaveBeenCalledWith('mine', {
      action: 'delete',
      group: 'saved',
    })
    await expectClosed()
  },
}

export const Create: Story = {
  render: () => <ViewSwitcher onCreate={onCreate} schema={savedGroupSchema} />,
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

export const CreateLabel: Story = {
  render: () => (
    <ViewSwitcher
      onCreate={onCreate}
      schema={defineViewSwitcher({
        ...savedGroupSchema,
        labels: { create: 'Nova' },
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('button', { name: 'Nova' })).toBeVisible()
    await closeDialog()
  },
}

export const NoCreateWithoutHandler: Story = {
  render: () => <ViewSwitcher schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.queryByRole('button', { name: 'Criar nova view' }),
    ).toBeNull()
    await closeDialog()
  },
}

export const LoadingItemCount: Story = {
  render: () => (
    <ViewSwitcherMenu label="Todas">
      <ViewSwitcherItems loading loadingItemCount={5}>
        <ViewSwitcherItem label="Todas" onSelect={noop} selected />
      </ViewSwitcherItems>
    </ViewSwitcherMenu>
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

export const LoadingKeepsSelectable: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      loading={{ saved: true }}
      onValueChange={onChange}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onChange.mockClear()
    const dialog = within(await open(canvasElement, 'Minha fila'))
    const saved = within(dialog.getByRole('group', { name: 'Salvas' }))
    const known = saved.getByRole('button', { name: 'Minha fila' })
    await expect(saved.getAllByRole('button')).toEqual([known])
    await expect(known).toHaveAttribute('aria-current', 'true')

    await userEvent.click(known)
    await expect(onChange).toHaveBeenCalledTimes(1)
    await expect(onChange).toHaveBeenCalledWith('mine', {
      group: 'saved',
      reason: 'select',
    })
    await expectClosed()
  },
}

export const UpdateBeforeCreate: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      onAction={onAction}
      onCreate={onCreate}
      schema={labelledSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = await open(canvasElement, 'Minha fila (alterada)')
    const actions = [
      ...dialog.querySelectorAll<HTMLElement>(
        '[data-slot="view-switcher-update"], [data-slot="view-switcher-create"]',
      ),
    ].map((element) => element.textContent)
    await expect(actions).toEqual(['Atualizar “Minha fila”', 'Criar nova view'])
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Atualizar “Minha fila”' }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith('mine', {
      action: 'update',
      group: 'saved',
    })
    await expectClosed()
  },
}

export const UpdateNeedsGroup: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="all"
      modified
      onAction={onAction}
      schema={labelledSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement, 'Todas (alterada)')
    await expect(
      dialog.querySelector('[data-slot="view-switcher-update"]'),
    ).toBeNull()
    await closeDialog()
  },
}

export const UpdateDefaultTexts: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      onAction={onAction}
      schema={defineViewSwitcher({ ...savedGroupSchema, labels: {} })}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, 'Minha fila'))
    await expect(
      dialog.getByRole('button', { name: 'Update view' }),
    ).toBeVisible()
    await closeDialog()
  },
}

export const UnmodifiedTrigger: Story = {
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      onAction={onAction}
      schema={labelledSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await open(canvasElement, 'Minha fila')
    await expect(
      dialog.querySelector('[data-slot="view-switcher-update"]'),
    ).toBeNull()
    await closeDialog()
  },
}
