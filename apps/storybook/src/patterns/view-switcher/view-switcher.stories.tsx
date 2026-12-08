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
} from '@tc96/ui/patterns'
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
  FixedAndSavedLayout,
} from './view-switcher-layouts.tsx'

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

const describe = (story: string) => ({ docs: { description: { story } } })

export const Default: Story = {
  args: { create: true, options: true, search: true },
  parameters: describe(
    'The whole switcher from one schema: the search field, the Favoritos and Views groups, an options menu on every view and Criar nova view at the end. Every group takes its views from the server and lists the actions it allows. For a list where every view is the user’s own.',
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Pessoas contatadas recentemente',
      }),
    ).toBeVisible()
  },
}

export const FavoritesAbove: Story = {
  parameters: describe(
    'Two groups of the same kind: Favoritos first, under its own visible label, then the other views after a separator. For a list long enough that the user pins the views they return to.',
  ),
  render: () => <FavoritesAboveLayout {...viewSwitcherControlArgs} options />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Todas as pessoas' }),
    ).toBeVisible()
  },
}

export const FixedAndSaved: Story = {
  parameters: describe(
    'A group written in the schema, outside the search, then a saved group that takes every action. While the selection differs from what is saved, the trigger reads “(alterada)” and the update item sits before Criar nova view. For a list where some views always exist and the user saves variations of them.',
  ),
  render: () => <FixedAndSavedLayout />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Minha fila (alterada)',
      }),
    ).toBeVisible()
  },
}

export const Anatomy: Story = {
  render: () => (
    <ViewSwitcherMenu icon={<IconSlot />} label="ViewSwitcherMenu">
      <Slot name="children" />
    </ViewSwitcherMenu>
  ),
}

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
  labels: { empty: 'Nada encontrado' },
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'The popover is a labelled dialog, not a menu, and the trigger shows the icon of the selected view.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Tab reaches the trigger, Enter opens the dialog and Escape closes it, returning focus to the trigger.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A trigger composed by hand with no icon renders only its label and the caret, with no empty icon slot.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe('The trigger is a secondary button by default.'),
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

export const GhostVariant: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe('The ghost trigger has no fill until it is hovered.'),
  render: () => <ViewSwitcher schema={savedGroupSchema} variant="ghost" />,
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement)
    await expect(trigger).toHaveClass('hover:bg-accent')
    await expect(trigger).not.toHaveClass('bg-secondary')
  },
}

export const TruncatesTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A long view name in a narrow column is truncated in the trigger instead of growing past the column.',
  ),
  render: () => (
    <div className="w-48 min-w-0">
      <ViewSwitcher schema={longViewSchema} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const trigger = triggerOf(canvasElement, longLabel)
    await expect(trigger).toBeVisible()
    await expect(trigger.querySelector('.truncate')).not.toBeNull()
  },
}

export const TruncatesItem: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe('A long view name is truncated in its row.'),
  render: () => <ViewSwitcher schema={longViewSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, longLabel))
    await expect(
      dialog
        .getByRole('button', { name: longLabel })
        .querySelector('.truncate'),
    ).not.toBeNull()
    await closeDialog()
  },
}

export const SearchDefaults: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A schema search with no texts names the field Buscar views and uses Buscar views... as its placeholder.',
  ),
  render: () => (
    <ViewSwitcher
      schema={defineViewSwitcher({ ...savedGroupSchema, search: {} })}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.getByRole('searchbox', { name: 'Buscar views' }),
    ).toHaveAttribute('placeholder', 'Buscar views...')
    await closeDialog()
  },
}

const onSearch = fn()

export const SearchReports: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A search field composed by hand reports each typed text through `onValueChange`.',
  ),
  render: () => (
    <ViewSwitcherMenu label="Todas">
      <ViewSwitcherSearch onValueChange={onSearch} value="" />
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'The label and the placeholder of the search field come from the schema’s search.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Typing filters every group by label, ignoring case; with no match left the popover shows the empty text.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A group with searchable false stays whole while the search filters the others.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'The search field shows only once the searchable groups reach the schema’s minViews.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Every group is a fieldset named by its schema label; only a group with showLabel adds a visible heading.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A group composed by hand with no label is named Views.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A view without an icon name renders no icon slot; one with a name renders its icon.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe('Only the selected view is marked as current.'),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Choosing a view reports it with its group, closes the popover and names the trigger after it.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A count sits at the end of its row, before the options button, and is hidden from assistive technology.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A count of 0 renders; a view with no count renders nothing.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'formatCountLabel names a row that has a count; a row without one and the options button keep the view name.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Without formatCountLabel a row with a count is named by its label alone.',
  ),
  render: () => <ViewSwitcher counts={{ all: 3 }} schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(dialog.getByRole('button', { name: 'Todas' })).toBeVisible()
    await closeDialog()
  },
}

export const CountSurvivesTruncation: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'When the label is truncated the count stays whole inside the row.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Without onAction no view has an options button and the update item stays out, even for a modified view of a group that lists update.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'The options button of a view is named Opções de followed by the view; a view whose group lists no action has none.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'labels.options names the options button, with {label} replaced by the view.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'The options open as a menu next to the popover, which stays open; Escape closes the menu first.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'The menu lists the actions of the group in a fixed order, delete after a separator; choosing one calls onAction with the view and the action and closes the popover.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'An action the group leaves out of its actions does not show; with only delete the menu has no separator.',
  ),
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

export const Pending: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'While pending, Duplicar and the update item are disabled and call nothing.',
  ),
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      onAction={onAction}
      pending
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = within(await open(canvasElement, 'Minha fila'))
    await expect(
      dialog.getByRole('button', { name: 'Atualizar view' }),
    ).toBeDisabled()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Minha fila' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getByRole('menuitem', { name: 'Duplicar' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(onAction).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await closeDialog()
  },
}

export const Create: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'With onCreate the popover ends with Criar nova view, which calls it once and closes the popover.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe('labels.create names the create item.'),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe('Without onCreate the create item stays out.'),
  render: () => <ViewSwitcher schema={savedGroupSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    await expect(
      dialog.queryByRole('button', { name: 'Criar nova view' }),
    ).toBeNull()
    await closeDialog()
  },
}

export const Loading: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A runtime group with loading is busy, shows three skeleton rows under its label and leaves the other groups alone.',
  ),
  render: () => (
    <ViewSwitcher loading={{ saved: true }} schema={savedGroupSchema} />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement))
    const saved = dialog.getByRole('group', { name: 'Salvas' })
    await expect(saved).toHaveAttribute('aria-busy', 'true')
    const skeletonRows = saved.querySelectorAll(
      ':scope > div[aria-hidden="true"]',
    )
    await expect(skeletonRows).toHaveLength(3)
    for (const row of skeletonRows) {
      await expect(row.querySelector('[data-slot="skeleton"]')).not.toBeNull()
    }
    await expect(
      dialog.getByRole('group', { name: 'Views' }),
    ).not.toHaveAttribute('aria-busy')
    await closeDialog()
  },
}

export const LoadingItemCount: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A group composed by hand sets how many skeleton rows it shows while loading.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'While a group loads, the view already known stays selectable above the skeleton rows.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'For a modified view of a group that lists update, the update item sits before the create item, is named by labels.update and calls onAction with update.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'A modified view whose group does not list update has no update item.',
  ),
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
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'With no labels.modified or labels.update the trigger keeps the view name and the update item reads Atualizar view.',
  ),
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      onAction={onAction}
      schema={savedGroupSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await open(canvasElement, 'Minha fila'))
    await expect(
      dialog.getByRole('button', { name: 'Atualizar view' }),
    ).toBeVisible()
    await closeDialog()
  },
}

export const ModifiedTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'While modified, the trigger is written by labels.modified.',
  ),
  render: () => (
    <ViewSwitcher
      defaultValue="mine"
      modified
      schema={labelledSchema}
      views={{ saved: savedFixture }}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      triggerOf(canvasElement, 'Minha fila (alterada)'),
    ).toBeVisible()
  },
}

export const UnmodifiedTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: describe(
    'Without modified the trigger keeps the view name and the update item stays out.',
  ),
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
