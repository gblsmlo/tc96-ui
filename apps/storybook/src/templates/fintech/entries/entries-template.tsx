import { PlusIcon } from '@phosphor-icons/react'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogEntryValues,
  FinanceRecordDialogLabels,
  FinanceRecordDialogOption,
  FinanceRecordDialogPerson,
} from '@tc96/ui/blocks/application/record-dialog/finance'
import { FinanceRecordDialog } from '@tc96/ui/blocks/application/record-dialog/finance'
import type {
  RecordPreview6Category,
  RecordPreview6Changes,
  RecordPreview6LabelsOverride,
  RecordPreview6Person,
  RecordPreview6Record,
} from '@tc96/ui/blocks/application/record-preview/record-preview-6'
import { RecordPreview6 } from '@tc96/ui/blocks/application/record-preview/record-preview-6'
import type { StatsFinanceSummary } from '@tc96/ui/blocks/application/stats/finance'
import { StatsFinance } from '@tc96/ui/blocks/application/stats/finance'
import type {
  FinanceAccount,
  FinanceEntry,
  FinanceEntryView,
  FinancePerson,
} from '@tc96/ui/blocks/data/finance'
import { Finance } from '@tc96/ui/blocks/data/finance'
import { Button } from '@tc96/ui/button'
import { PageWithSidebar } from '@tc96/ui/patterns'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@tc96/ui/sidebar'
import { Stack } from '@tc96/ui/stack'
import { Text } from '@tc96/ui/text'
import { useState } from 'react'

const navigation = [
  { href: '#entries', label: 'Lançamentos' },
  { href: '#receivables', label: 'Contas a receber' },
  { href: '#statement', label: 'Extrato' },
  { href: '#payments', label: 'Pagamentos' },
] as const

/** Props of `EntriesTemplate`. Every list is prepared by the app: the page never fetches, filters, sorts or saves. */
export interface EntriesTemplateProps {
  /** Accounts of the entries list: the Conta filter and the account cells. */
  accounts: FinanceAccount[]
  /** Record count of each view of the entries list. */
  counts?: Partial<Record<FinanceEntryView, number>>
  /** Entries of the current page, already filtered, sorted and in display order. */
  entries: FinanceEntry[]
  /** Accounts the new entry dialog offers. */
  dialogAccounts: readonly FinanceRecordDialogAccount[]
  /** Categories the new entry dialog offers. */
  dialogCategories: readonly FinanceRecordDialogCategoryOption[]
  /** Clients the new entry dialog offers. */
  dialogClients: readonly FinanceRecordDialogOption[]
  /** Id of the signed-in person, preselected as the owner in the dialog. */
  dialogCurrentUserId?: string
  /** Texts of the new entry dialog. */
  dialogLabels?: Partial<FinanceRecordDialogLabels>
  /** People who can own the entry in the dialog. */
  dialogOwners: readonly FinanceRecordDialogPerson[]
  /** Called with the changed fields when the user edits a property of the previewed entry. */
  onEntryChange: (entryId: string, changes: RecordPreview6Changes) => void
  /** Called with the values when the user saves the new entry. */
  onEntrySave: (values: FinanceRecordDialogEntryValues) => void
  /** Called with the new page when the user changes it. */
  onPageChange: (page: number) => void
  /** Called with the id of the previewed entry when the user chooses Quitar. */
  onEntrySettle: (entryId: string) => void
  /** Number of pages of the entries list. */
  pageCount: number
  /** Current page of the entries list, starting at 1. */
  page: number
  /** Entries per page. */
  pageSize: number
  /** People who can own an entry in the list filters and cells. */
  owners: FinancePerson[]
  /** Categories the preview offers. */
  previewCategories: readonly RecordPreview6Category[]
  /** Cost centers the preview offers. */
  previewCostCenters: readonly PropertyOption[]
  /** Texts of the entry preview. */
  previewLabels?: RecordPreview6LabelsOverride
  /** People who can be the owner of the previewed entry. */
  previewMembers: readonly RecordPreview6Person[]
  /** Accounts the preview offers. */
  previewAccounts: readonly PropertyOption[]
  /** The preview data of every entry, matched to the list by id. */
  previewRecords: readonly RecordPreview6Record[]
  /** Balances and flows of the summary cards above the list. */
  summary: StatsFinanceSummary
  /** The current calendar day (`2026-12-01`) the dialog uses as the default due date. */
  today: string
  /** IANA time zone of the dialog dates. */
  timeZone?: string
  /** Total number of entries across every page. */
  total: number
}

/**
 * The entries page of a finance app (Lançamentos): a sidebar with the finance navigation, a header with the title and the
 * "Novo lançamento" action, the summary cards and the entries list. Built on `PageWithSidebar` and mounts `StatsFinance`,
 * `Finance` with the `entries` context, `RecordPreview6` and `FinanceRecordDialog`. The primary action opens the dialog and
 * activating a row opens the preview of that entry; the page keeps only that UI state.
 */
export function EntriesTemplate({
  accounts,
  counts,
  dialogAccounts,
  dialogCategories,
  dialogClients,
  dialogCurrentUserId,
  dialogLabels,
  dialogOwners,
  entries,
  onEntryChange,
  onEntrySave,
  onEntrySettle,
  onPageChange,
  owners,
  page,
  pageCount,
  pageSize,
  previewAccounts,
  previewCategories,
  previewCostCenters,
  previewLabels,
  previewMembers,
  previewRecords,
  summary,
  timeZone,
  today,
  total,
}: Readonly<EntriesTemplateProps>) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [previewId, setPreviewId] = useState<string | null>(null)
  const previewRecord =
    previewRecords.find((record) => record.id === previewId) ?? null

  return (
    <PageWithSidebar
      header={
        <Stack align="center" direction="row" justify="between">
          <h1 className="font-semibold text-lg">Lançamentos</h1>
          <Button onClick={() => setDialogOpen(true)}>
            <PlusIcon />
            Novo lançamento
          </Button>
        </Stack>
      }
      sidebar={
        <>
          <SidebarHeader>
            <Text weight="semibold">Financeiro</Text>
          </SidebarHeader>
          <SidebarGroup>
            <SidebarGroupLabel>Navegação</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigation.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={item.href === '#entries'}
                      render={<a href={item.href}>{item.label}</a>}
                    ></SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </>
      }
    >
      <Stack className="p-4" gap="4">
        <h2 className="sr-only">Resumo</h2>
        <StatsFinance locale="pt-BR" summary={summary} />
        <Finance
          accounts={accounts}
          context="entries"
          counts={counts}
          onOpen={setPreviewId}
          onPageChange={onPageChange}
          owners={owners}
          page={page}
          pageCount={pageCount}
          pageSize={pageSize}
          records={entries}
          total={total}
        />
      </Stack>
      <RecordPreview6
        accounts={previewAccounts}
        categories={previewCategories}
        costCenters={previewCostCenters}
        labels={previewLabels}
        locale="pt-BR"
        members={previewMembers}
        onOpenChange={(open) => {
          if (!open) setPreviewId(null)
        }}
        onRecordChange={(changes) => {
          if (previewId) onEntryChange(previewId, changes)
        }}
        onSettle={() => {
          if (previewId) onEntrySettle(previewId)
        }}
        open={previewRecord !== null}
        record={previewRecord}
      />
      <FinanceRecordDialog
        accounts={dialogAccounts}
        categories={dialogCategories}
        category="saas"
        clients={dialogClients}
        context="entries"
        currentUserId={dialogCurrentUserId}
        kind="income"
        labels={dialogLabels}
        onOpenChange={setDialogOpen}
        onSave={(values) => {
          onEntrySave(values)
          setDialogOpen(false)
        }}
        open={dialogOpen}
        owners={dialogOwners}
        timeZone={timeZone}
        today={today}
      />
    </PageWithSidebar>
  )
}
