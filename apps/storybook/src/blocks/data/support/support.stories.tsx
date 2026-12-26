import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Support1 as Support1Block,
  type Support1Props,
} from '@tc96/blocks/data/support/support-1'
import {
  Support2 as Support2Block,
  type Support2Props,
  type SupportRule,
} from '@tc96/blocks/data/support/support-2'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { owners, rules, tickets } from './fixtures/support.ts'
import { support1DefinitionPtBr } from './fixtures/support-1-definition-texts.ts'
import { support2DefinitionPtBr } from './fixtures/support-2-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { rulesResource, ticketsResource } from './fixtures/support-api.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

const pageSize = 20

const meta = {
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    owners,
    pageCount: Math.ceil(tickets.length / pageSize),
    records: tickets.slice(0, pageSize),
    search: '',
    total: tickets.length,
  },
  component: metaComponent<Support1Props>(Support1Block),
  parameters: {
    docs: {
      usage: `
import { Support1 } from '@tc96/blocks/data/support/support-1'

export function SupportQueue({ page, state, onStateChange, onAction }) {
  return (
    <Support1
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
  subcomponents: { Support2: metaComponent<Support2Props>(Support2Block) },
  title: 'Blocks/Data/Support',
} satisfies Meta<Support1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Support1: Story = {
  ...storedStory(ticketsResource),
  name: 'Support1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Support1Block}
      resource={ticketsResource}
    />
  ),
}

function moved<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items]
  const [item] = next.splice(from, 1)
  if (item !== undefined) next.splice(to, 0, item)
  return next
}

function RoutingRules({ onAction, ...props }: Support2Props) {
  const [order, setOrder] = useState<readonly SupportRule[]>(rules)
  return (
    <Support2Block
      definition={support2DefinitionPtBr}
      locale="pt-BR"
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

type RulesStory = StoryObj<Support2Props>

const routingRules = {
  args: { pageCount: 1, records: rules, total: rules.length },
  render: (args) => (
    <Support2Block
      definition={support2DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
} satisfies RulesStory

export const Support2: RulesStory = {
  ...storedStory(rulesResource),
  args: routingRules.args,
  name: 'Support2',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Support2Block}
      resource={rulesResource}
    />
  ),
}

const [firstRule, secondRule] = rules
const [firstTicket] = tickets

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

export const RuleSwitchReportsAnEdit: RulesStory = {
  ...routingRules,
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

export const RuleKeyboardMoveReportsOneReorder: RulesStory = {
  ...routingRules,
  render: (args) => <RoutingRules locale="pt-BR" {...args} />,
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

export const RuleEscapeReportsNothing: RulesStory = {
  ...routingRules,
  render: (args) => <RoutingRules locale="pt-BR" {...args} />,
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

export const RulesResetOrderReportsTheEvent: RulesStory = {
  ...routingRules,
  args: { ...routingRules.args, orderChanged: true },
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
  args: { definition: support1DefinitionPtBr },
  play: async ({ args, canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('searchbox', { name: 'Buscar chamados' }),
      'S{Enter}',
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
  args: {
    defaultState: { pageSize: 10 },
    definition: support1DefinitionPtBr,
    pageCount: 2,
    records: tickets.slice(0, 10),
  },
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
  args: { definition: support1DefinitionPtBr },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('combobox', {
        name: 'Linhas por página',
      }),
    )
    await userEvent.click(await screen.findByRole('option', { name: '50' }))
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 50 }),
      { pageSize: 50, type: 'pageSize' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectionUpdatesTheStatus: Story = {
  args: { definition: support1DefinitionPtBr },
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
  args: { definition: support1DefinitionPtBr },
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

export const Support2SavesThePreference: RulesStory = savedPreferenceStory(
  rulesResource,
  { density: 'compact' },
  Support2,
)
