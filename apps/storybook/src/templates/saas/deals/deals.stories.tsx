import { HandshakeIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { recordDialog3People } from '../../../blocks/application/record-dialog/fixtures/record-dialog-3.ts'
import {
  boardLeads,
  owners,
  stages,
  stageValues,
  leadTags as tags,
} from '../../../blocks/data/crm/fixtures/crm.ts'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { type DealsPreviewRecord, DealsTemplate } from './deals-template'

const people = owners.map((owner) => ({
  fallback: owner.label
    .split(' ')
    .map((part) => part[0])
    .join(''),
  label: owner.label,
  value: owner.id,
}))

const previewRecords: DealsPreviewRecord[] = boardLeads.map((lead) => ({
  description: lead.contact ?? undefined,
  id: lead.id,
  title: lead.title,
  value: {
    info: {
      createdBy: lead.ownerId,
      id: lead.id,
      updatedAt: '2026-11-27T18:05:00.000Z',
    },
    properties: {
      owner: lead.ownerId,
      priority: lead.tagIds.includes('quente') ? 'high' : 'medium',
      status:
        lead.stageId === 'contrato'
          ? 'done'
          : lead.stageId === 'novo'
            ? 'todo'
            : 'in-progress',
      tags: lead.tagIds.includes('quente') ? ['urgent'] : [],
    },
    schedule: { due: lead.nextActionAt ?? null },
  },
}))

const meta = {
  args: {
    crm: {
      leads: boardLeads,
      onCreateInStage: fn(),
      onGroupByChange: fn(),
      onModeChange: fn(),
      onOwnerFilterChange: fn(),
      onStageChange: fn(),
      onStageFilterChange: fn(),
      onTagFilterChange: fn(),
      owners,
      stageValues,
      stages,
      tags,
    },
    dialog: {
      labels: { titleAncestor: 'Negócios' },
      onCreate: fn(),
      people: recordDialog3People,
    },
    onExpand: fn(),
    preview: {
      displayLabels: ptBRPropertyLabels,
      groups: {
        info: { options: { createdBy: people } },
        properties: { options: { owner: people } },
      },
      onValueChange: fn(),
      timeZone: 'America/Sao_Paulo',
    },
    previewRecords,
    shell: {
      onSignOut: fn(),
      onWorkspaceChange: fn(),
      user: { email: 'marina@risine.example', name: 'Marina Costa' },
      workspaceId: 'sales',
      workspaces: [
        {
          description: 'Time comercial',
          id: 'sales',
          logo: <HandshakeIcon aria-hidden="true" />,
          name: 'Risine CRM',
        },
      ],
    },
  },
  component: DealsTemplate,
  parameters: { layout: 'fullscreen' },
  title: 'Templates/SaaS/Deals',
} satisfies Meta<typeof DealsTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Deals',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('heading', { name: 'Negócios' }),
    ).toBeVisible()
    await userEvent.click(
      await canvas.findByRole('button', {
        name: `Abrir ${boardLeads[0].title}`,
      }),
    )
    const dialog = await within(document.body).findByRole('dialog')
    await waitFor(() =>
      expect(within(dialog).getByText(boardLeads[0].title)).toBeVisible(),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(within(document.body).queryByRole('dialog')).toBeNull(),
    )
  },
}
