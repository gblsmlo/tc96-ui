import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Support,
  type SupportProps,
  type SupportRule,
  type SupportRulesProps,
} from '@tc96/ui/blocks/data/support'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { owners, rules, tickets } from './fixtures/support.ts'

const pageSize = 10

const meta = {
  args: {
    context: 'tickets',
    onAction: fn(),
    onStateChange: fn(),
    owners,
    pageCount: Math.ceil(tickets.length / pageSize),
    records: tickets.slice(0, pageSize),
    search: '',
    total: tickets.length,
  },
  component: metaComponent<SupportProps>(Support),
  parameters: {
    docs: {
      usage: `
import { Support } from '@tc96/ui/blocks/data/support'

export function SupportQueue({ page, state, onStateChange, onAction }) {
  return (
    <Support
      context="tickets"
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={page.pageCount}
      records={page.tickets}
      state={state}
      total={page.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <Support<undefined> {...args} />,
  title: 'Blocks/Data/Support',
} satisfies Meta<SupportProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Support',
}

function moved<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items]
  const [item] = next.splice(from, 1)
  if (item !== undefined) next.splice(to, 0, item)
  return next
}

function RoutingRules({ onAction, ...props }: SupportRulesProps) {
  const [order, setOrder] = useState<readonly SupportRule[]>(rules)
  return (
    <Support
      {...props}
      onAction={(action) => {
        onAction?.(action)
        if (action.type === 'reorder')
          setOrder((current) =>
            moved(current, action.fromIndex, action.toIndex),
          )
      }}
      records={order}
    />
  )
}

const rulesArgs = { context: 'rules', records: rules } as const

export const Rules: Story = {
  args: rulesArgs,
  render: (args) => (
    <RoutingRules {...(args as unknown as SupportRulesProps)} />
  ),
}

const [firstRule, secondRule] = rules
const [firstTicket] = tickets

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

export const RuleSwitchReportsAnEdit: Story = {
  args: rulesArgs,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('switch', {
        name: `Ativar a regra ${firstRule.name}`,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'enabled',
      id: firstRule.id,
      type: 'edit',
      value: !firstRule.enabled,
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RuleKeyboardMoveReportsOneReorder: Story = {
  args: rulesArgs,
  render: Rules.render,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const handle = await waitFor(() =>
      canvas.getByRole('button', {
        name: `Arrastar para reordenar a regra ${firstRule.name}`,
      }),
    )
    await waitFor(() => expect(handle).toBeEnabled())
    handle.focus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(liveRegionText()).toBe(
        `Regra ${firstRule.name} pega na posição 1 de ${rules.length}.`,
      ),
    )
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')
    await waitFor(() => expect(args.onAction).toHaveBeenCalledOnce())
    await expect(args.onAction).toHaveBeenCalledWith({
      fromIndex: 0,
      id: firstRule.id,
      overId: secondRule.id,
      toIndex: 1,
      type: 'reorder',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(liveRegionText()).toBe(
        `Regra ${firstRule.name} solta na posição 2 de ${rules.length}.`,
      ),
    )
    const [, first, second] = canvas.getAllByRole('row')
    await expect(first).toHaveTextContent(secondRule.name)
    await expect(second).toHaveTextContent(firstRule.name)
  },
  tags: ['!dev', '!autodocs'],
}

export const RuleEscapeReportsNothing: Story = {
  args: rulesArgs,
  render: Rules.render,
  play: async ({ args, canvasElement }) => {
    const handle = await waitFor(() =>
      within(canvasElement).getByRole('button', {
        name: `Arrastar para reordenar a regra ${firstRule.name}`,
      }),
    )
    await waitFor(() => expect(handle).toBeEnabled())
    handle.focus()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(liveRegionText()).toBe(
        `Movimento da regra ${firstRule.name} cancelado.`,
      ),
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RulesResetOrderReportsTheEvent: Story = {
  args: { ...rulesArgs, orderChanged: true },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Restaurar ordem' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'resetOrder',
      payload: null,
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const SearchReportsTheEvent: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('searchbox', { name: 'Buscar chamados' }),
      'S',
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'search',
      payload: 'S',
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const PaginationReportsThePage: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('1–10 de 11')).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const PageSizeReportsOneChange: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('combobox', {
        name: 'Linhas por página',
      }),
    )
    await userEvent.click(await screen.findByRole('option', { name: '20' }))
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 20 }),
      { pageSize: 20, type: 'pageSize' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectionUpdatesTheStatus: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('checkbox', {
        name: `Selecionar ${firstTicket.code}`,
      }),
    )
    const actions = within(
      await within(canvasElement).findByRole('toolbar', {
        name: 'Ações dos chamados selecionados',
      }),
    )
    await userEvent.click(
      actions.getByRole('button', { name: 'Atualizar status' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Resolvido' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'status',
      choice: 'resolved',
      ids: [firstTicket.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const ExportReportsTheEvent: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exportar CSV' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'export',
      payload: null,
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}
