import { ScalesIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  legalRecordDialogActions,
  legalRecordDialogClients,
  legalRecordDialogContracts,
  legalRecordDialogDivisions,
  legalRecordDialogHeldNumber,
  legalRecordDialogLawyers,
  legalRecordDialogMatterPhases,
  legalRecordDialogOwners,
  legalRecordDialogPhases,
  legalRecordDialogSubjects,
  legalRecordDialogVenues,
} from '../../../blocks/application/record-dialog/fixtures/legal-record-dialog.ts'
import {
  MATTER_TIME_ZONE,
  matterContracts,
  matterPreviewLabels,
} from '../../../blocks/application/record-preview/fixtures/record-preview-7.ts'
import {
  clients,
  matterCounts,
  matters,
  owners,
  phases,
  tags,
} from '../../../blocks/data/legal/fixtures/legal.ts'
import { MattersTemplate } from './matters-template'

const meta = {
  args: {
    dialog: {
      actions: legalRecordDialogActions,
      clients: legalRecordDialogClients,
      contracts: legalRecordDialogContracts,
      currentUserId: 'admin',
      divisions: legalRecordDialogDivisions,
      heldNumbers: [legalRecordDialogHeldNumber],
      lawyers: legalRecordDialogLawyers,
      matterPhases: legalRecordDialogMatterPhases,
      onOpenHeld: fn(),
      onSave: fn(),
      onSearch: fn(),
      owners: legalRecordDialogOwners,
      phases: legalRecordDialogPhases,
      subjects: legalRecordDialogSubjects,
      venues: legalRecordDialogVenues,
    },
    legal: {
      clients,
      counts: matterCounts,
      onModeChange: fn(),
      onOwnerChange: fn(),
      onPageChange: fn(),
      onSavePreference: fn(),
      onSelectedIdsChange: fn(),
      onSortChange: fn(),
      onStageChange: fn(),
      onViewChange: fn(),
      owners,
      page: 1,
      pageCount: 1,
      pageSize: 25,
      phases,
      records: matters,
      tags,
      total: matters.length,
    },
    onExpand: fn(),
    preview: {
      contracts: matterContracts,
      labels: matterPreviewLabels,
      locale: 'pt-BR',
      onRecordChange: fn(),
      people: owners.map((owner) => ({
        fallback: owner.label
          .split(' ')
          .map((part) => part[0])
          .join(''),
        label: owner.label,
        value: owner.id,
      })),
      phases: phases.map((phase) => ({ label: phase.label, value: phase.id })),
      tags: tags.map((tag) => ({ label: tag.label, value: tag.id })),
      timeZone: MATTER_TIME_ZONE,
    },
    shell: {
      onSignOut: fn(),
      onWorkspaceChange: fn(),
      user: { email: 'helena@escritorio.example', name: 'Helena Prado' },
      workspaceId: 'office',
      workspaces: [
        {
          description: 'Contencioso cível',
          id: 'office',
          logo: <ScalesIcon aria-hidden="true" />,
          name: 'Prado Advocacia',
        },
      ],
    },
  },
  component: MattersTemplate,
  parameters: { layout: 'fullscreen' },
  title: 'Templates/LawTech/Matters',
} satisfies Meta<typeof MattersTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Matters',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('heading', { name: 'Processos' }),
    ).toBeVisible()
    const [row] = await canvas.findAllByText(matters[0].title)
    const trigger = row.closest('tr')?.querySelector('button')
    if (!trigger) throw new Error('The matter row has no open trigger')
    await userEvent.click(trigger)
    const dialog = await within(document.body).findByRole('dialog')
    await waitFor(() =>
      expect(within(dialog).getByText(matters[0].title)).toBeVisible(),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(within(document.body).queryByRole('dialog')).toBeNull(),
    )
  },
}
