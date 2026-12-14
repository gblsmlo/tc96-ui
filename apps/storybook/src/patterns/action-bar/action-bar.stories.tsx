import {
  ArchiveIcon,
  EnvelopeSimpleIcon,
  EnvelopeSimpleOpenIcon,
  FileTextIcon,
  PrinterIcon,
  ShieldIcon,
  TrashIcon,
  UserMinusIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ActionBar,
  type ActionBarContext,
  type ActionBarGroup,
} from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { IconSlot } from '../../test-utils/anatomy-slot'
import { metaComponent } from '../../test-utils/meta-component'
import {
  type ActionBarControls,
  actionBarControlArgs,
  actionBarControlArgTypes,
} from './action-bar-controls.ts'
import {
  type ActionHandler,
  ComposedActionBar,
  type DraftRow,
} from './action-bar-layouts.tsx'

interface BehaviorArgs {
  onAction: ActionHandler
  onClearSelection: () => void
  onMore: (context: ActionBarContext<DraftRow>) => void
}

type ActionBarStoryArgs = ActionBarControls & BehaviorArgs

const meta = {
  args: {
    ...actionBarControlArgs,
    onAction: fn(),
    onClearSelection: fn(),
    onMore: fn(),
  },
  argTypes: {
    ...actionBarControlArgTypes,
    onAction: { control: false },
    onClearSelection: { control: false },
    onMore: { control: false },
  },
  component: metaComponent(ActionBar),
  parameters: { layout: 'centered' },
  render: ({ onAction, onClearSelection, onMore, ...controls }) => (
    <ComposedActionBar {...controls} />
  ),
  title: 'Patterns/ActionBar',
} satisfies Meta<ActionBarStoryArgs>

export default meta

type Story = StoryObj<ActionBarStoryArgs>

export const Default: Story = {}

export const MultipleRows: Story = {
  args: { selectedCount: 4 },
}

export const VariantDefault: Story = {
  args: { variant: 'default' },
  name: 'Variant default',
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
}

export const WithoutSubmenu: Story = {
  render: () => <ComposedActionBar {...actionBarControlArgs} submenu={false} />,
}

export const WithoutClearButton: Story = {
  render: () => (
    <ComposedActionBar {...actionBarControlArgs} clearButton={false} />
  ),
}

export const WithoutIcons: Story = {
  render: () => <ComposedActionBar {...actionBarControlArgs} icons={false} />,
}

export const WithShortcuts: Story = {
  render: () => <ComposedActionBar {...actionBarControlArgs} shortcuts />,
}

export const Movable: Story = {
  render: (args) => (
    <ComposedActionBar {...args} storageKey="storybook:action-bar:movable" />
  ),
}

const clearSelection = () => {}

const selectedMembers = [
  { email: 'ana.souza@vendas.com.br', id: 'usr-31' },
  { email: 'bruno.lima@vendas.com.br', id: 'usr-44' },
]

const selectedMessages = [
  { id: 'msg-2041', subject: 'Proposta comercial revisada' },
  { id: 'msg-2043', subject: 'Nota fiscal de outubro' },
  { id: 'msg-2050', subject: 'Agenda da reunião de quinta' },
]

const selectedOrders = [
  { id: 'PED-8812', status: 'pago' },
  { id: 'PED-8815', status: 'pago' },
  { id: 'PED-8819', status: 'aguardando pagamento' },
  { id: 'PED-8820', status: 'pago' },
  { id: 'PED-8823', status: 'pago' },
]

export const TeamMembers: Story = {
  render: () => (
    <ActionBar
      actions={[
        {
          items: [
            {
              icon: <EnvelopeSimpleIcon aria-hidden="true" />,
              label: 'Reenviar convite',
              variant: 'primary',
            },
            {
              icon: <ShieldIcon aria-hidden="true" />,
              label: 'Alterar papel',
              submenu: [
                {
                  items: [
                    { label: 'Administrador' },
                    { label: 'Editor' },
                    { label: 'Leitor' },
                  ],
                  label: 'Papel no workspace',
                },
              ],
            },
          ],
        },
        {
          items: [
            {
              icon: <UserMinusIcon aria-hidden="true" />,
              label: 'Remover do time',
              variant: 'destructive',
            },
          ],
        },
      ]}
      onClearSelection={clearSelection}
      selectedCount={selectedMembers.length}
      selectedRows={selectedMembers}
    />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = within(canvasElement).getByRole('toolbar')
    await expect(within(toolbar).getByText('2 selecionados')).toBeVisible()
    await expect(
      within(toolbar).getByRole('button', { name: 'Alterar papel' }),
    ).toHaveAttribute('aria-haspopup', 'menu')
  },
}

export const InboxMessages: Story = {
  render: () => (
    <ActionBar
      actions={[
        {
          items: [
            {
              icon: <EnvelopeSimpleOpenIcon aria-hidden="true" />,
              label: 'Marcar como lida',
              shortcut: 'I',
            },
            {
              icon: <ArchiveIcon aria-hidden="true" />,
              label: 'Arquivar',
              shortcut: 'E',
            },
          ],
        },
        {
          items: [
            {
              label: 'Mover para…',
              submenu: [
                {
                  items: [
                    { label: 'Clientes' },
                    { label: 'Financeiro' },
                    { label: 'Fornecedores' },
                  ],
                  label: 'Pastas',
                },
              ],
            },
            {
              icon: <TrashIcon aria-hidden="true" />,
              label: 'Excluir',
              shortcut: '#',
              variant: 'destructive',
            },
          ],
        },
      ]}
      onClearSelection={clearSelection}
      selectedCount={selectedMessages.length}
      selectedRows={selectedMessages}
    />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = within(canvasElement).getByRole('toolbar')
    await expect(within(toolbar).getByText('3 selecionados')).toBeVisible()
    await expect(
      within(toolbar).getByRole('button', { name: 'Excluir' }),
    ).toBeVisible()
  },
}

export const OrdersAwaitingPayment: Story = {
  render: () => (
    <ActionBar
      actions={[
        {
          items: [
            {
              disabled: selectedOrders.some((order) => order.status !== 'pago'),
              icon: <FileTextIcon aria-hidden="true" />,
              label: 'Emitir notas fiscais',
              variant: 'primary',
            },
            {
              icon: <PrinterIcon aria-hidden="true" />,
              label: 'Imprimir etiquetas',
            },
          ],
        },
        {
          items: [
            {
              icon: <XCircleIcon aria-hidden="true" />,
              label: 'Cancelar pedidos',
              variant: 'destructive',
            },
          ],
        },
      ]}
      onClearSelection={clearSelection}
      selectedCount={selectedOrders.length}
      selectedRows={selectedOrders}
    />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = within(canvasElement).getByRole('toolbar')
    await expect(within(toolbar).getByText('5 selecionados')).toBeVisible()
    await expect(
      within(toolbar).getByRole('button', { name: 'Emitir notas fiscais' }),
    ).toBeDisabled()
  },
}

const clearNothing = () => {}

const anatomyActions: ActionBarGroup[] = [
  {
    id: 'first',
    items: [
      { id: 'primary', label: 'ActionBarItem', variant: 'primary' },
      {
        icon: <IconSlot />,
        id: 'shortcut',
        label: 'ActionBarItem',
        shortcut: 'K',
      },
    ],
  },
  {
    id: 'second',
    items: [
      {
        label: 'ActionBarItem with submenu',
        submenu: [
          {
            items: [{ label: 'ActionBarItem' }],
            label: 'ActionBarGroup',
          },
        ],
      },
    ],
  },
]

export const Anatomy: Story = {
  render: () => (
    <ActionBar
      actions={anatomyActions}
      onClearSelection={clearNothing}
      selectedCount={1}
    />
  ),
}

const toolbarName = 'Ações dos itens selecionados'

const twoRows = {
  selectedCount: 2,
  selectedRows: [{ id: 'draft-1' }, { id: 'draft-2' }],
}

const getToolbar = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('toolbar', { name: toolbarName })

const openSubmenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Mais opções' }),
  )
  return screen.findByRole('menu')
}

const closeSubmenu = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const ToolbarRole: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} />,
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    await expect(toolbar).toBeVisible()
    await expect(toolbar).toHaveAttribute('data-slot', 'action-bar')
  },
}

export const HiddenWithoutSelection: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedActionBar {...actionBarControlArgs} selectedCount={0} />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('toolbar')).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="action-bar"]'),
    ).toBeNull()
  },
}

export const CountsTheSelection: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <ComposedActionBar {...actionBarControlArgs} selectedCount={1} />
      <ComposedActionBar {...actionBarControlArgs} selectedCount={4} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [one, four] = within(canvasElement).getAllByRole('toolbar') as [
      HTMLElement,
      HTMLElement,
    ]
    await expect(within(one).getByText('1 selecionado')).toBeVisible()
    await expect(within(four).getByText('4 selecionados')).toBeVisible()
  },
}

export const DividerBetweenGroups: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <ComposedActionBar {...actionBarControlArgs} />
      <ComposedActionBar {...actionBarControlArgs} submenu={false} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [twoGroups, oneGroup] = within(canvasElement).getAllByRole(
      'toolbar',
    ) as [HTMLElement, HTMLElement]
    const separators = within(twoGroups).getAllByRole('separator')
    await expect(separators).toHaveLength(1)
    const [separator] = separators as [HTMLElement]
    await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
    const archive = within(twoGroups).getByRole('button', { name: 'Arquivar' })
    const more = within(twoGroups).getByRole('button', { name: 'Mais opções' })
    await expect(
      archive.compareDocumentPosition(separator) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    await expect(
      separator.compareDocumentPosition(more) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    await expect(within(oneGroup).queryByRole('separator')).toBeNull()
  },
}

export const SelectCallsOnSelect: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ComposedActionBar
      {...actionBarControlArgs}
      onAction={onAction}
      selectedCount={2}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Arquivar' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('archive', twoRows)
  },
}

export const SubmenuItemCallsOnSelect: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction, onMore }) => (
    <ComposedActionBar
      {...actionBarControlArgs}
      onAction={onAction}
      onMore={onMore}
      selectedCount={2}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openSubmenu(canvasElement)
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Duplicar' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('duplicate', twoRows)
    await expect(args.onMore).not.toHaveBeenCalled()
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const TriggerMarksOpenSubmenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Mais opções',
    })
    await expect(trigger).toHaveAttribute('data-slot', 'menu-trigger')
    await expect(trigger).not.toHaveAttribute('data-popup-open')
    await openSubmenu(canvasElement)
    await expect(trigger).toHaveAttribute('data-popup-open')
    await expect(trigger).toHaveAttribute('data-pressed')
    await closeSubmenu()
    await expect(trigger).not.toHaveAttribute('data-popup-open')
    await expect(trigger).not.toHaveAttribute('data-pressed')
  },
}

export const SubmenuOpensAbove: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="px-16 pt-80 pb-16">
      <ComposedActionBar {...actionBarControlArgs} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Mais opções',
    })
    const menu = await openSubmenu(canvasElement)
    await expect(menu).toHaveAttribute('data-side', 'top')
    await waitFor(() =>
      expect(menu.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        trigger.getBoundingClientRect().top,
      ),
    )
    await closeSubmenu()
  },
}

export const SubmenuIsNotModal: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ComposedActionBar {...actionBarControlArgs} onAction={onAction} />
  ),
  play: async ({ args, canvasElement }) => {
    await openSubmenu(canvasElement)
    const archive = within(canvasElement).getByRole('button', {
      name: 'Arquivar',
    })
    const box = archive.getBoundingClientRect()
    const hit = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    )
    await expect(archive.contains(hit)).toBe(true)
    await userEvent.click(archive)
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('archive', {
      selectedCount: 1,
      selectedRows: [{ id: 'draft-1' }],
    })
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const GroupLabelsOnlyInSubmenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} groupLabels />,
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    await expect(within(toolbar).queryByText('Principais')).toBeNull()
    await expect(within(toolbar).queryByText('Mais')).toBeNull()
    const menu = await openSubmenu(canvasElement)
    const organize = within(menu).getByRole('group', { name: 'Organizar' })
    await expect(
      within(organize).getByRole('menuitem', { name: 'Duplicar' }),
    ).toBeVisible()
    await expect(
      within(menu).getByRole('group', { name: 'Remover' }),
    ).toBeVisible()
    await closeSubmenu()
  },
}

export const SubmenuGroupsSeparated: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} />,
  play: async ({ canvasElement }) => {
    const menu = await openSubmenu(canvasElement)
    const groups = within(menu).getAllByRole('group')
    await expect(groups).toHaveLength(2)
    const separators = within(menu).getAllByRole('separator')
    await expect(separators).toHaveLength(1)
    const [first, second] = groups as [HTMLElement, HTMLElement]
    const [separator] = separators as [HTMLElement]
    await expect(
      first.compareDocumentPosition(separator) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    await expect(
      separator.compareDocumentPosition(second) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    await closeSubmenu()
  },
}

export const ClearSelection: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction, onClearSelection }) => (
    <ComposedActionBar
      {...actionBarControlArgs}
      onAction={onAction}
      onClearSelection={onClearSelection}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Limpar seleção' }),
    )
    await expect(args.onClearSelection).toHaveBeenCalledOnce()
    await expect(args.onAction).not.toHaveBeenCalled()
  },
}

export const NoClearButtonWithoutHandler: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedActionBar {...actionBarControlArgs} clearButton={false} />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    await expect(
      within(toolbar).queryByRole('button', { name: 'Limpar seleção' }),
    ).toBeNull()
    await expect(
      within(toolbar).getByRole('button', { name: 'Mais opções' }),
    ).toBeVisible()
  },
}

export const DisabledAction: Story = {
  args: { disabled: true },
  render: () => <ComposedActionBar {...actionBarControlArgs} disabled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Enviar' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Arquivar' })).toBeEnabled()
  },
}

export const DisabledSubmenuTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} disabledMore />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Mais opções',
    })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveAttribute('data-disabled')
  },
}

export const DisabledSubmenuItem: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ComposedActionBar
      {...actionBarControlArgs}
      disabledMove
      onAction={onAction}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const menu = await openSubmenu(canvasElement)
    const move = within(menu).getByRole('menuitem', { name: 'Mover para…' })
    await expect(move).toHaveAttribute('data-disabled')
    await expect(move).toHaveAttribute('aria-disabled', 'true')
    move.click()
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(menu).toBeVisible()
    await expect(
      within(menu).getByRole('menuitem', { name: 'Duplicar' }),
    ).not.toHaveAttribute('data-disabled')
    await closeSubmenu()
  },
}

export const ContextWithoutRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ActionBar<DraftRow>
      actions={[
        {
          items: [
            {
              label: 'Arquivar',
              onSelect: (context) => onAction('archive', context),
            },
          ],
        },
      ]}
      selectedCount={3}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Arquivar' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('archive', {
      selectedCount: 3,
      selectedRows: [],
    })
  },
}

export const ShortcutKeepsTheName: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} shortcuts />,
  play: async ({ canvasElement }) => {
    const archive = within(canvasElement).getByRole('button', {
      name: 'Arquivar',
    })
    const shortcut = within(archive).getByText('E')
    await expect(shortcut.tagName).toBe('KBD')
    await expect(shortcut).toBeVisible()
  },
}

export const KeyboardActivation: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ComposedActionBar {...actionBarControlArgs} onAction={onAction} />
  ),
  play: async ({ args, canvasElement }) => {
    const send = within(canvasElement).getByRole('button', { name: 'Enviar' })
    await userEvent.tab()
    await expect(send).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('send', {
      selectedCount: 1,
      selectedRows: [{ id: 'draft-1' }],
    })
  },
}

export const SubmenuByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ComposedActionBar {...actionBarControlArgs} onAction={onAction} />
  ),
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Mais opções',
    })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const menu = await screen.findByRole('menu')
    const duplicate = within(menu).getByRole('menuitem', { name: 'Duplicar' })
    await waitFor(() => expect(duplicate).toHaveFocus())
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('duplicate', {
      selectedCount: 1,
      selectedRows: [{ id: 'draft-1' }],
    })
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

const mixedNotice =
  'Só publicações sem processo são vinculadas ou descartadas juntas.'

export const NoticeIsAPoliteStatusAboveTheBar: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedActionBar {...actionBarControlArgs} notice={mixedNotice} />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    const notice = within(canvasElement).getByRole('status')
    await expect(notice).toHaveTextContent(mixedNotice)
    await expect(notice).toHaveAttribute('data-slot', 'action-bar-notice')
    await expect(toolbar.contains(notice)).toBe(false)
    await expect(notice.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      toolbar.getBoundingClientRect().top,
    )
  },
}

export const NoNoticeLeavesNoStatus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div data-testid="parent">
      <ComposedActionBar {...actionBarControlArgs} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="action-bar-notice"]'),
    ).toBeNull()
    await expect(getToolbar(canvasElement).parentElement).toBe(
      canvas.getByTestId('parent'),
    )
  },
}

export const NoticeHiddenWithoutSelection: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedActionBar
      {...actionBarControlArgs}
      notice={mixedNotice}
      selectedCount={0}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('status')).toBeNull()
    await expect(within(canvasElement).queryByRole('toolbar')).toBeNull()
  },
}

export const NoticeWrapsWithoutWideningTheBar: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex w-96 flex-col items-center gap-4">
      <ComposedActionBar
        {...actionBarControlArgs}
        notice={mixedNotice}
        submenu={false}
      />
      <ComposedActionBar {...actionBarControlArgs} submenu={false} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [withNotice, withoutNotice] = within(canvasElement).getAllByRole(
      'toolbar',
    ) as [HTMLElement, HTMLElement]
    const notice = within(canvasElement).getByRole('status')
    const lineHeight = Number.parseFloat(getComputedStyle(notice).lineHeight)
    await expect(withNotice.getBoundingClientRect().width).toBe(
      withoutNotice.getBoundingClientRect().width,
    )
    await expect(notice.getBoundingClientRect().width).toBeLessThanOrEqual(384)
    await expect(notice.clientHeight).toBeGreaterThan(lineHeight * 1.5)
  },
}

export const ClassNameMergesIntoRoot: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedActionBar {...actionBarControlArgs} className="w-96" />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    await expect(toolbar.getBoundingClientRect().width).toBe(384)
    await expect(toolbar).not.toHaveClass('w-fit')
  },
}

const positionKey = 'storybook:action-bar:position'

const forgetPosition = () => {
  window.localStorage.removeItem(positionKey)
  return () => window.localStorage.removeItem(positionKey)
}

const savedPosition = () => window.localStorage.getItem(positionKey)

const getHandle = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Mover barra de ações' })

const centerOf = (element: HTMLElement) => {
  const box = element.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

const dragBy = async (handle: HTMLElement, dx: number, dy: number) => {
  const start = centerOf(handle)
  await userEvent.pointer([
    {
      coords: { clientX: start.x, clientY: start.y },
      keys: '[MouseLeft>]',
      target: handle,
    },
    { coords: { clientX: start.x + dx, clientY: start.y + dy } },
    { keys: '[/MouseLeft]' },
  ])
}

export const NoHandleWithoutStorageKey: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedActionBar {...actionBarControlArgs} />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole('button', {
        name: 'Mover barra de ações',
      }),
    ).toBeNull()
    await expect(getToolbar(canvasElement)).not.toHaveAttribute('style')
  },
}

export const DragMovesAndSavesThePosition: Story = {
  beforeEach: forgetPosition,
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="p-24">
      <ComposedActionBar {...actionBarControlArgs} storageKey={positionKey} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    const handle = getHandle(canvasElement)
    await expect(handle).toHaveAttribute('data-slot', 'action-bar-handle')
    const before = toolbar.getBoundingClientRect()
    await dragBy(handle, -30, -20)
    await waitFor(() =>
      expect(toolbar.getBoundingClientRect().left).toBe(before.left - 30),
    )
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top - 20)
    await expect(toolbar).not.toHaveAttribute('data-dragging')
    await expect(savedPosition()).toBe('{"x":-30,"y":-20}')
  },
}

export const ArrowKeysMoveAndHomeResets: Story = {
  beforeEach: forgetPosition,
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="p-24">
      <ComposedActionBar {...actionBarControlArgs} storageKey={positionKey} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    const handle = getHandle(canvasElement)
    const before = toolbar.getBoundingClientRect()
    handle.focus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{Shift>}{ArrowLeft}{/Shift}')
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top - 16)
    await expect(toolbar.getBoundingClientRect().left).toBe(before.left - 40)
    await expect(savedPosition()).toBe('{"x":-40,"y":-16}')
    await userEvent.keyboard('{Home}')
    await expect(toolbar.getBoundingClientRect().left).toBe(before.left)
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top)
    await expect(savedPosition()).toBeNull()
  },
}

export const RestoresTheSavedPosition: Story = {
  beforeEach: () => {
    window.localStorage.setItem(positionKey, '{"x":-24,"y":-12}')
    return () => window.localStorage.removeItem(positionKey)
  },
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="p-24">
      <ComposedActionBar
        {...actionBarControlArgs}
        notice={mixedNotice}
        storageKey={positionKey}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const root = getToolbar(canvasElement).parentElement as HTMLElement
    await expect(root.style.translate).toBe('-24px -12px')
    await userEvent.dblClick(getHandle(canvasElement))
    await expect(root.style.translate).toBe('')
    await expect(savedPosition()).toBeNull()
  },
}

export const StaysInsideTheScreen: Story = {
  beforeEach: forgetPosition,
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="p-24">
      <ComposedActionBar {...actionBarControlArgs} storageKey={positionKey} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const toolbar = getToolbar(canvasElement)
    await dragBy(getHandle(canvasElement), -5000, -5000)
    await waitFor(() => expect(toolbar.getBoundingClientRect().left).toBe(0))
    await expect(toolbar.getBoundingClientRect().top).toBe(0)
    await dragBy(getHandle(canvasElement), 10000, 10000)
    await waitFor(() =>
      expect(toolbar.getBoundingClientRect().right).toBe(window.innerWidth),
    )
    await expect(toolbar.getBoundingClientRect().bottom).toBe(
      window.innerHeight,
    )
  },
}

export const NestedSubmenuItemCallsOnSelect: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ActionBar<DraftRow>
      actions={[
        {
          items: [
            {
              label: 'Mais ações',
              submenu: [
                {
                  items: [
                    {
                      label: 'Prioridade',
                      submenu: [
                        {
                          items: [
                            {
                              label: 'Alta',
                              onSelect: (context) => onAction('high', context),
                            },
                            { label: 'Baixa' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ]}
      selectedCount={2}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Mais ações' }),
    )
    const more = within(await screen.findByRole('menu'))
    await userEvent.click(more.getByRole('menuitem', { name: 'Prioridade' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Alta' }))
    await expect(args.onAction).toHaveBeenCalledWith(
      'high',
      expect.objectContaining({ selectedCount: 2 }),
    )
  },
}
