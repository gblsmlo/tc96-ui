import { BankIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { financeRecordDialogLabelsPtBr } from '@tc96/ui/blocks/application/record-dialog/finance'
import type { RecordPreview6Record } from '@tc96/ui/blocks/application/record-preview/record-preview-6'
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
import {
  entryMembers,
  entryPreviewLabels,
} from '../../../blocks/application/record-preview/fixtures/record-preview-6.ts'
import { entryCountsOf } from '../../../blocks/data/finance/fixtures/dataset.ts'
import { fintechDataset } from '../../../blocks/data/finance/fixtures/fintech.ts'
import { EntriesTemplate } from './entries-template'

const { accounts, entries, owners } = fintechDataset

const previewRecords: RecordPreview6Record[] = entries.map((entry) => ({
  accountId: entry.accountId,
  amountCents: entry.amountCents,
  canEdit: entry.canEdit,
  canSettle: entry.canSettle,
  categoryId: entry.categoryId,
  costCenterId: null,
  counterpartAccountId: entry.counterpartAccountId,
  dueOn: entry.dueOn,
  id: entry.id,
  kind: entry.kind,
  payer: null,
  responsibleId: entry.ownerId,
  situation: entry.situation,
  target: null,
  title: entry.title,
}))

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
    onEntryChange: fn(),
    onEntrySave: fn(),
    onEntrySettle: fn(),
    onPageChange: fn(),
    owners,
    page: 1,
    pageCount: Math.ceil(entries.length / 10),
    pageSize: 10,
    previewAccounts: accounts.map(({ id, label }) => ({ label, value: id })),
    previewCategories: [],
    previewCostCenters: [],
    previewLabels: entryPreviewLabels,
    previewMembers: entryMembers,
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
    await body.getByRole('button', { name: 'Fechar detalhes' }).click()
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
  },
}
