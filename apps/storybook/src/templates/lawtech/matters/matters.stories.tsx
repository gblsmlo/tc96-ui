import { ScalesIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  recordDialogLegal1Actions,
  recordDialogLegal1Clients,
  recordDialogLegal1Contracts,
  recordDialogLegal1Divisions,
  recordDialogLegal1HeldNumber,
  recordDialogLegal1Lawyers,
  recordDialogLegal1MatterPhases,
  recordDialogLegal1Owners,
  recordDialogLegal1Phases,
  recordDialogLegal1Subjects,
  recordDialogLegal1Venues,
} from '../../../blocks/application/record-dialog/fixtures/record-dialog-legal.ts'
import {
  documentsValue,
  financeFieldsValue,
} from '../../../blocks/application/record-group/record-group-values.ts'
import {
  clients,
  matterCounts,
  matters,
  owners,
  phases,
  tags,
} from '../../../blocks/data/legal/fixtures/legal.ts'
import { type MattersPreviewRecord, MattersTemplate } from './matters-template'

const people = owners.map((owner) => ({
  fallback: owner.label
    .split(' ')
    .map((part) => part[0])
    .join(''),
  label: owner.label,
  value: owner.id,
}))

const previewRecords: MattersPreviewRecord[] = matters.map((matter) => ({
  description: matter.number ?? undefined,
  id: matter.id,
  title: matter.title,
  value: {
    documents: documentsValue,
    fees: financeFieldsValue,
    info: { createdBy: matter.ownerId, id: matter.id },
    lawsuit: {
      court: matter.court,
      instance: matter.instance,
    },
    parties: {
      client: matter.clients[0] ?? null,
      pole: matter.pole,
    },
    properties: {
      area: matter.area,
      number: matter.number,
      owner: matter.ownerId,
      phase: matter.phaseId,
      tags: matter.tagIds,
    },
  },
}))

const meta = {
  args: {
    dialog: {
      actions: recordDialogLegal1Actions,
      clients: recordDialogLegal1Clients,
      contracts: recordDialogLegal1Contracts,
      currentUserId: 'admin',
      divisions: recordDialogLegal1Divisions,
      heldNumbers: [recordDialogLegal1HeldNumber],
      lawyers: recordDialogLegal1Lawyers,
      matterPhases: recordDialogLegal1MatterPhases,
      onOpenHeld: fn(),
      onSave: fn(),
      onSearch: fn(),
      owners: recordDialogLegal1Owners,
      phases: recordDialogLegal1Phases,
      subjects: recordDialogLegal1Subjects,
      venues: recordDialogLegal1Venues,
    },
    legal: {
      catalogs: { clients, people: owners, phases, tags },
      counts: matterCounts,
      onAction: fn(),
      onStateChange: fn(),
      pageCount: 1,
      pageSize: 25,
      records: matters,
      total: matters.length,
    },
    onExpand: fn(),
    preview: {
      groups: {
        info: { options: { createdBy: people } },
        parties: {
          options: {
            client: clients.map((client) => ({
              fallback: client.label.slice(0, 2).toUpperCase(),
              label: client.label,
              value: client.label,
            })),
          },
        },
        properties: {
          options: {
            owner: people,
            phase: phases.map((phase) => ({
              label: phase.label,
              value: phase.id,
            })),
            tags: tags.map((tag) => ({ label: tag.label, value: tag.id })),
          },
        },
      },
      onValueChange: fn(),
      timeZone: 'America/Sao_Paulo',
    },
    previewRecords,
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

const [, lawsuit] = matters

export const DropsAMoveToAPhaseOfTheOtherKind: Story = {
  args: { legal: { ...meta.args.legal, defaultState: { layout: 'kanban' } } },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', { name: 'Novo processo ou caso' }),
    ).toBeNull()
    const drag = async (key: 'ArrowLeft' | 'ArrowRight') => {
      const handle = await canvas.findByRole('button', {
        name: `Mover card ${lawsuit.title}`,
      })
      handle.focus()
      await userEvent.keyboard('[Space]')
      await userEvent.keyboard(`[${key}]`)
      await userEvent.keyboard('[Space]')
      await waitFor(() =>
        expect(
          document.querySelector('[data-dnd-overlay]'),
        ).toBeEmptyDOMElement(),
      )
    }
    await drag('ArrowLeft')
    await expect(args.legal.onAction).not.toHaveBeenCalled()
    await drag('ArrowRight')
    await expect(args.legal.onAction).toHaveBeenCalledWith({
      groupBy: 'stage',
      id: lawsuit.id,
      to: 'instrucao',
      type: 'move',
    })
  },
  tags: ['!dev', '!autodocs'],
}
