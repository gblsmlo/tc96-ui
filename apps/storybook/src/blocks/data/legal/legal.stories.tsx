import type { Meta, StoryObj } from '@storybook/react-vite'
import { Legal, type LegalProps } from '@tc96/ui/blocks/data/legal'
import { expect, fn, screen, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  clients,
  contracts,
  deadlineCounts,
  deadlines,
  fees,
  firmClients,
  matterCounts,
  matters,
  monitoringCounts,
  monitorings,
  owners,
  phases,
  publications,
  tags,
} from './fixtures/legal.ts'

const meta = {
  args: {
    catalogs: { clients, people: owners, phases, tags },
    context: 'matters',
    counts: matterCounts,
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    pageSize: 25,
    records: matters,
    total: matters.length,
  },
  component: metaComponent<LegalProps>(Legal),
  parameters: { layout: 'padded' },
  render: (args) => <Legal {...args} />,
  title: 'Blocks/Data/Legal',
} satisfies Meta<LegalProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Legal',
}

export const Deadlines: Story = {
  args: {
    context: 'deadlines',
    counts: deadlineCounts,
    records: deadlines,
    total: deadlines.length,
  },
}

export const Publications: Story = {
  args: {
    context: 'publications',
    records: publications,
    total: publications.length,
  },
}

export const Monitoring: Story = {
  args: {
    context: 'monitoring',
    counts: monitoringCounts,
    records: monitorings,
    total: monitorings.length,
  },
}

export const Contracts: Story = {
  args: {
    context: 'contracts',
    records: contracts,
    total: contracts.length,
  },
}

export const Fees: Story = {
  args: {
    context: 'fees',
    records: fees,
    total: fees.length,
  },
}

export const Clients: Story = {
  args: {
    context: 'clients',
    records: firmClients,
    total: firmClients.length,
  },
}

const [firstMatter] = matters

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    defaultState: { selectedIds: [firstMatter.id] },
    pending: true,
  },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstMatter.title,
      'Carregando processos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos processos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CreatesTheKindOfTheView: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Novo processo ou caso' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /^Caso/ }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      option: 'matter',
      type: 'create',
    })
  },
  tags: ['!dev', '!autodocs'],
}

const pendingArgs = { pending: true, records: [], total: 0 }

export const MountsOnceInTheTable: Story = {
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstMatter.title,
  }),
}

export const MountsOnceInTheKanban: Story = {
  args: { defaultState: { layout: 'kanban' } },
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
    recordText: firstMatter.title,
  }),
}
