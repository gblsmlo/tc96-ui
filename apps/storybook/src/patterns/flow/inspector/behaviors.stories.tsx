import {
  FlowInspector,
  FlowInspectorLogs,
  type FlowInspectorProps,
  type FlowLogEntry,
  type FlowLogFilter,
} from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { flowInspectorPtBr } from '../../../vocabulary/pt-br/patterns/flow.ts'
import {
  desktop,
  InspectorFrame,
  mobile,
  StatefulInspector,
} from './inspector-fixtures'

const timeout = 5000

const frame = {
  build: <p>Conteúdo do build</p>,
  children: <button type="button">Salvar passo</button>,
  logs: <p>Conteúdo dos logs</p>,
  status: <p>Conteúdo do status</p>,
  title: 'Enviar mensagem',
} satisfies Partial<FlowInspectorProps>

const twoLogs: FlowLogEntry[] = [
  {
    description: 'Passed: 1.842 tokens',
    id: 'a',
    sequence: 1,
    status: 'success',
    stepId: 's1',
    stepName: 'Claude',
  },
  {
    description: 'Falhou ao enviar',
    id: 'b',
    sequence: 2,
    status: 'failed',
    stepId: 's2',
    stepName: 'Resend',
  },
]

interface BehaviorArgs extends FlowInspectorProps {
  onEmptyAction: () => void
  onFilterChange: (filter: FlowLogFilter) => void
}

const meta = preview.type<{ args: BehaviorArgs }>().meta({
  args: {
    ...flowInspectorPtBr,
    ...frame,
    onClose: fn(),
    onEmptyAction: fn(),
    onFilterChange: fn(),
    onTabChange: fn(),
    open: true,
    tab: 'build',
  },
  component: metaComponent<BehaviorArgs>(FlowInspector),
  decorators: [InspectorFrame],
  globals: desktop,
  parameters: { layout: 'padded' },
  render: ({ onEmptyAction, onFilterChange, ...props }) => (
    <FlowInspector {...props} />
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Inspector/Behaviors',
})

export const CloseButtonCallsOnClose = meta.story({
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Fechar detalhes do passo',
      }),
    )
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const TabsReportChange = meta.story({
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      within(canvas.getByRole('tablist', { name: 'Seções do passo' }))
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(['Build', 'Status', 'Logs'])
    await expect(canvas.getByRole('tab', { name: 'Build' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await userEvent.click(canvas.getByRole('tab', { name: 'Status' }))
    await expect(args.onTabChange).toHaveBeenCalledOnce()
    await expect(args.onTabChange).toHaveBeenLastCalledWith('status')
  },
})

export const TabsByKeyboard = meta.story({
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    canvas.getByRole('tab', { name: 'Build' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: 'Status' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onTabChange).toHaveBeenCalledOnce()
    await expect(args.onTabChange).toHaveBeenLastCalledWith('status')
  },
})

export const DisabledTabsDoNotReport = meta.story({
  args: { disabledTabs: ['status', 'logs'] },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('tab', { name: 'Status' })
    await expect(status).toHaveAttribute('aria-disabled', 'true')
    await expect(canvas.getByRole('tab', { name: 'Logs' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    status.click()
    canvas.getByRole('tab', { name: 'Build' }).focus()
    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(args.onTabChange).not.toHaveBeenCalled()
  },
})

export const SheetClosesFromItsButtonBelowMd = meta.story({
  globals: mobile,
  render: ({ onClose, onTabChange }) => (
    <StatefulInspector {...frame} onClose={onClose} onTabChange={onTabChange} />
  ),
  play: async ({ args }) => {
    const dialog = await screen.findByRole('dialog', {
      name: 'Detalhes do passo',
    })
    await expect(document.querySelector('aside')).toBeNull()
    await expect(within(dialog).getByText('Conteúdo do build')).toBeVisible()
    await expect(within(dialog).getAllByRole('tab')).toHaveLength(3)
    await expect(
      within(dialog).getByRole('button', { name: 'Salvar passo' }),
    ).toBeVisible()

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Fechar detalhes do passo' }),
    )
    await expect(args.onClose).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), {
      timeout,
    })
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const EscapeClosesTheSheetBelowMd = meta.story({
  globals: mobile,
  render: ({ onClose, onTabChange }) => (
    <StatefulInspector {...frame} onClose={onClose} onTabChange={onTabChange} />
  ),
  play: async ({ args }) => {
    await screen.findByRole('dialog', { name: 'Detalhes do passo' })
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce())
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), {
      timeout,
    })
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const LogsFilterPressedAndReported = meta.story({
  render: ({ onFilterChange }) => (
    <FlowInspectorLogs
      {...flowInspectorPtBr}
      entries={twoLogs}
      filter="step"
      onFilterChange={onFilterChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Filtrar logs',
    })
    const step = within(group).getByRole('button', { name: 'Este passo' })
    const all = within(group).getByRole('button', { name: 'Todos os passos' })
    await expect(step).toHaveAttribute('aria-pressed', 'true')
    await expect(all).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(all)
    await expect(args.onFilterChange).toHaveBeenCalledOnce()
    await expect(args.onFilterChange).toHaveBeenLastCalledWith('all')
  },
})

export const LogsEmptyRunsAction = meta.story({
  render: ({ onEmptyAction, onFilterChange }) => (
    <FlowInspectorLogs
      {...flowInspectorPtBr}
      emptyActionLabel="Executar uma vez"
      entries={[]}
      filter="all"
      onEmptyAction={onEmptyAction}
      onFilterChange={onFilterChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Sem logs ainda')).toBeVisible()
    await expect(canvas.getByText('0 entradas')).toBeVisible()
    await expect(canvas.queryByRole('list')).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Executar uma vez' }),
    )
    await expect(args.onEmptyAction).toHaveBeenCalledOnce()
  },
})
