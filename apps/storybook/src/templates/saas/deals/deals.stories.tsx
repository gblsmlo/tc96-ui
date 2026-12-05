import { HandshakeIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { createRecordPreview3Catalog } from '@tc96/ui/blocks/application/record-preview/record-preview-3'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { recordDialog3People } from '../../../blocks/application/record-dialog/fixtures/record-dialog-3.ts'
import {
  TASKS_TIME_ZONE,
  tasksCatalogLabels,
  tasksPreviewLabels,
} from '../../../blocks/application/record-preview/fixtures/record-preview-3.ts'
import {
  boardLeads,
  owners,
  stages,
  stageValues,
  leadTags as tags,
} from '../../../blocks/data/crm/fixtures/crm.ts'
import { DealsTemplate } from './deals-template'

const previewRecords = boardLeads.map((lead) => ({
  assigneeIds: lead.ownerId ? [lead.ownerId] : [],
  creatorId: lead.ownerId,
  description: lead.contact,
  dueAt: lead.nextActionAt ? `${lead.nextActionAt}T12:00:00.000Z` : null,
  id: lead.id,
  kindId: lead.origin,
  overdue: lead.nextActionOverdue,
  priority: lead.tagIds.includes('quente') ? 'high' : 'medium',
  status:
    lead.stageId === 'contrato'
      ? 'done'
      : lead.stageId === 'novo'
        ? 'todo'
        : 'in-progress',
  tagIds: lead.tagIds,
  title: lead.title,
  updatedAt: '2026-11-27T18:05:00.000Z',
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
      catalog: createRecordPreview3Catalog(tasksCatalogLabels),
      kinds: [
        { label: 'Indicação', value: 'referral' },
        { label: 'Site', value: 'website' },
        { label: 'Cliente atual', value: 'existing-client' },
        { label: 'Redes sociais', value: 'social-media' },
        { label: 'Evento', value: 'event' },
        { label: 'Anúncios', value: 'paid-ads' },
        { label: 'Outra', value: 'other' },
      ],
      labels: {
        ...tasksPreviewLabels,
        fields: {
          ...tasksPreviewLabels.fields,
          assignees: 'Responsável',
          due: 'Próxima ação',
          kind: 'Origem',
        },
        noKind: 'Sem origem',
      },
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
      tags: tags.map((tag) => ({ label: tag.label, value: tag.id })),
      timeZone: TASKS_TIME_ZONE,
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
