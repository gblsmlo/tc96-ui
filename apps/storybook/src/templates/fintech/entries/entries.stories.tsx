import { BankIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { financeRecordDialogLabelsPtBr } from '@tc96/blocks/application/record-dialog/finance'
import { stateLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'
import { expect, fn, waitFor, within } from 'storybook/test'
import {
  saasAccounts,
  saasCategories,
  saasClients,
  saasCurrentUserId,
  saasOwners,
} from '../../../blocks/application/record-dialog/finance/fixtures/saas.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from '../../../blocks/application/record-dialog/finance/fixtures/shared.ts'
import { entryCountsOf } from '../../../blocks/data/finance/fixtures/dataset.ts'
import { fintechDataset } from '../../../blocks/data/finance/fixtures/fintech.ts'
import { type EntriesPreviewRecord, EntriesTemplate } from './entries-template'

const { accounts, entries, owners } = fintechDataset

const brl = new Intl.NumberFormat('pt-BR', {
  currency: 'BRL',
  style: 'currency',
})

const situationBadges = {
  canceled: { label: statusLabels.canceled },
  open: { label: 'A vencer', tone: 'warning' },
  overdue: { label: stateLabels.overdue, tone: 'danger' },
  renegotiated: { label: 'Renegociado', tone: 'info' },
  settled: { label: stateLabels.paid, tone: 'success' },
} as const

const people = owners.map((owner) => ({
  fallback: owner.label
    .split(' ')
    .map((part) => part[0])
    .join(''),
  label: owner.label,
  value: owner.id,
}))

const previewRecords: EntriesPreviewRecord[] = entries.map((entry) => {
  const amount = brl.format(entry.amountCents / 100)
  const badge = situationBadges[entry.situation]
  const paid = entry.situation === 'settled'
  return {
    canSettle: entry.canSettle,
    id: entry.id,
    title: entry.title,
    value: {
      entries: [{ badge, id: entry.id, text: amount, title: entry.title }],
      fees: {
        contracted: amount,
        receivable: paid ? brl.format(0) : amount,
        received: paid ? amount : brl.format(0),
        standing: { ...badge, text: entry.dueOn },
      },
      info: { createdBy: entry.ownerId, id: entry.id },
    },
  }
})

const pageEntries = entries.slice(0, 10)

const meta = {
  args: {
    accounts,
    counts: entryCountsOf(entries),
    dialogAccounts: saasAccounts,
    dialogCategories: saasCategories,
    dialogClients: saasClients,
    dialogCurrentUserId: saasCurrentUserId,
    dialogLabels: financeRecordDialogLabelsPtBr,
    dialogOwners: saasOwners,
    entries: pageEntries,
    onEntrySave: fn(),
    onEntrySettle: fn(),
    onPageChange: fn(),
    owners,
    page: 1,
    pageCount: Math.ceil(entries.length / 10),
    pageSize: 10,
    preview: {
      groups: { info: { options: { createdBy: people } } },
      timeZone: 'America/Sao_Paulo',
    },
    previewRecords,
    summary: fintechDataset.statementSummary,
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
    total: entries.length,
    shell: {
      onSignOut: fn(),
      onWorkspaceChange: fn(),
      user: { email: 'rafael@risine.example', name: 'Rafael Lima' },
      workspaceId: 'finance',
      workspaces: [
        {
          description: 'Financeiro',
          id: 'finance',
          logo: <BankIcon aria-hidden="true" />,
          name: 'Risine Finance',
        },
      ],
    },
  },
  component: EntriesTemplate,
  parameters: { layout: 'fullscreen' },
  title: 'Templates/FinTech/Entries',
} satisfies Meta<typeof EntriesTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Entries',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { name: 'Lançamentos' }),
    ).toBeVisible()
    await canvas.findByText(pageEntries[0].title)
    await canvas
      .getByRole('button', { name: `Abrir ${pageEntries[0].title}` })
      .click()
    const body = within(canvasElement.ownerDocument.body)
    const preview = await body.findByRole('dialog', {
      name: pageEntries[0].title,
    })
    await waitFor(() => expect(preview).toBeVisible())
    await body.getByRole('button', { name: 'Fechar' }).click()
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
  },
}
