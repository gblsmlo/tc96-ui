import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance5 as RecordGroupFinance5Block } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-5'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  alvaraFilters,
  alvaraLabels,
  alvaraSortOptions,
  alvaraStatusOf,
  alvaras,
  compareAlvaras,
} from '../../fixtures/alvaras.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellErrorMessage,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'
import { expectActionsInOrder } from '../finance-plays.ts'

interface AlvarasControls extends ShellControls {
  reasonless: boolean
  canRecord: boolean
  onAlvaraAction: (alvaraId: string, actionId: string) => void
  onOpen: (alvaraId: string) => void
}

function Alvaras({
  canRecord,
  onAlvaraAction,
  onOpen,
  reasonless,
  ...controls
}: Readonly<AlvarasControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareAlvaras,
    fieldOf: alvaraStatusOf,
    filters: alvaraFilters,
    rows: controls.empty || controls.loading ? [] : alvaras,
    sortOptions: alvaraSortOptions,
  })

  return (
    <RecordGroupFinance5Block
      alvaras={rows.map(({ actions, ...alvara }) => ({
        ...alvara,
        actions: canRecord ? actions : undefined,
        reversal:
          reasonless && alvara.reversal ? { reason: '' } : alvara.reversal,
      }))}
      labels={alvaraLabels}
      onAlvaraAction={onAlvaraAction}
      onOpen={onOpen}
      {...shellProps({ ...controls, add: controls.add && canRecord }, filter)}
    />
  )
}

const meta = {
  args: {
    ...shellArgs,
    canRecord: true,
    onAlvaraAction: fn(),
    onOpen: fn(),
    reasonless: false,
  },
  argTypes: {
    ...shellArgTypes,
    reasonless: {
      control: 'boolean',
      description: 'Reverses the alvará with an empty `reversal.reason`.',
    },
    canRecord: {
      control: 'boolean',
      description:
        'Passes `onAdd` and the row `actions`; off, the member cannot record.',
    },
    onAlvaraAction: { table: { disable: true } },
    onOpen: { table: { disable: true } },
  },
  component: Alvaras,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance5',
} satisfies Meta<typeof Alvaras>

export default meta

type Story = StoryObj<typeof meta>

const itemOf = (group: HTMLElement, name: string) => {
  const button = within(group).getByRole('button', { name })
  const item = button.closest<HTMLElement>('[data-slot="record-group-item"]')
  if (!item) throw new Error(`No row for ${name}`)
  return item
}

const trailingOf = (item: HTMLElement) => {
  const trailing = item.querySelector<HTMLElement>(
    '[data-slot="record-group-item-trailing"]',
  )
  if (!trailing) throw new Error('No trailing slot')
  return trailing
}

export const RecordGroupFinance5: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The alvarás of a lawsuit, one item per alvará: a 24px `IconFrame` with a scale, a title button that calls `onOpen(id)` with the alvará number and the muted received date, then the received amount, a neutral `RecordStatusBadge` when the alvará was reversed and the three-dots menu with its `actions`, reported as `onAlvaraAction(alvaraId, actionId)`. The division of the alvará (success fee, reimbursements, sucumbência and the client remainder, which stays in custody) sits below the item as `RecordGroupRow` rows with their date and amount, and a reversed alvará adds its reason. The block filters and sorts nothing: the story keeps the filter state and passes the visible alvarás.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await expect(group).toHaveAccessibleName('Alvarás 2')

    await expectActionsInOrder(group, [
      'Ver tudo',
      /^Filtrar/,
      'Registrar alvará',
    ])

    const received = itemOf(group, 'Alvará 2026/0481')
    const reversed = itemOf(group, 'Alvará 2026/0455')

    await expect(received.textContent).toContain('30 nov')
    await expect(trailingOf(received)).toHaveTextContent('R$ 100.000,00')
    await expect(within(received).queryByText('Estornado')).toBeNull()
    await expect(trailingOf(reversed)).toHaveTextContent(
      'R$ 24.500,00Estornado',
    )

    for (const item of [received, reversed]) {
      const width = trailingOf(item).getBoundingClientRect().width
      await expect(width).toBeGreaterThan(0)
      await expect(width).toBeLessThanOrEqual(210)
    }

    await expect(
      Array.from(
        group.querySelectorAll('[data-slot="record-group-row"]'),
        (row) => row.textContent,
      ),
    ).toEqual([
      'Honorário de êxito30 novR$ 30.000,00',
      'Reembolso de despesa30 novR$ 1.280,00',
      'Sucumbência30 novR$ 10.000,00',
      'Em custódia15 dezR$ 58.720,00',
      'Honorário de êxito03 novR$ 7.350,00',
      'Em custódia17 novR$ 17.150,00',
      'MotivoValor levantado em duplicidade',
    ])

    await userEvent.click(
      within(group).getByRole('button', { name: 'Alvará 2026/0455' }),
    )
    await expect(args.onOpen).toHaveBeenCalledWith('alvara-2')

    await expect(
      within(group).queryByRole('button', {
        name: 'Ações de Alvará 2026/0455',
      }),
    ).toBeNull()
    await userEvent.click(
      within(group).getByRole('button', { name: 'Ações de Alvará 2026/0481' }),
    )
    await expect(
      (await screen.findAllByRole('menuitem')).map((item) => item.textContent),
    ).toEqual(['Estornar alvará'])
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Estornar alvará' }),
    )
    await expect(args.onAlvaraAction).toHaveBeenCalledWith(
      'alvara-1',
      'reverse',
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    await userEvent.click(
      within(group).getByRole('button', { name: 'Registrar alvará' }),
    )
    await expect(args.onAdd).toHaveBeenCalledTimes(1)
  },
}

export const LoadingState: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: 'Alvarás',
    })

    await expect(group).toHaveAttribute('aria-busy', 'true')
    await expect(
      within(group).getByRole('status', { name: 'Carregando alvarás' }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(
      group.querySelectorAll('[data-slot="record-group-loading-row"]'),
    ).not.toHaveLength(0)
    await expect(
      within(group).queryByRole('button', { name: 'Alvará 2026/0481' }),
    ).toBeNull()
  },
}

export const EmptyState: Story = {
  args: { empty: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await expect(group).toHaveAttribute('data-empty', 'true')
    await expect(group).toHaveAccessibleName('Alvarás 0')
    await userEvent.click(
      within(group).getByRole('button', { name: /^Alvarás/ }),
    )
    await expect(
      within(group).getByText('Nenhum alvará registrado'),
    ).toBeVisible()
    await expect(
      within(group).queryByRole('button', { name: 'Alvará 2026/0481' }),
    ).toBeNull()
  },
}

export const ErrorState: Story = {
  args: { error: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await expect(within(group).getByRole('alert')).toHaveTextContent(
      shellErrorMessage,
    )
  },
}

export const ReadOnlyState: Story = {
  args: { canRecord: false },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await expect(
      within(group).getByRole('button', { name: 'Alvará 2026/0481' }),
    ).toBeVisible()
    await expect(
      within(group).queryByRole('button', { name: 'Registrar alvará' }),
    ).toBeNull()
    await expect(
      within(group).queryAllByRole('button', { name: /^Ações de/ }),
    ).toHaveLength(0)
  },
}

export const ReversedWithoutReasonState: Story = {
  args: { reasonless: true },
  play: async ({ canvasElement }) => {
    const group = await within(canvasElement).findByRole('region', {
      name: /^Alvarás/,
    })

    await expect(within(group).getByText('Estornado')).toBeVisible()
    await expect(within(group).queryByText('Motivo')).toBeNull()
  },
}
