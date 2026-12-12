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
import {
  type FinanceRecordPreviewSchema,
  financeRecordPreviewSchema,
  RecordPreview1,
  type RecordPreview1Props,
} from '@tc96/ui/blocks/application/record-preview/record-preview-1'
import {
  AppShellInsetSidebar,
  type AppShellInsetSidebarProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '@tc96/ui/blocks/application/shell/app-shell-inset-sidebar'
import type { StatsFinanceSummary } from '@tc96/ui/blocks/application/stats/finance'
import { StatsFinance } from '@tc96/ui/blocks/application/stats/finance'
import {
  Finance,
  type FinanceAccount,
  type FinanceEntry,
  type FinanceEntryView,
  type FinancePartsOptions,
  type FinancePerson,
  financeEntriesDefinition,
  financeEntriesParts,
} from '@tc96/ui/blocks/data/finance'
import { Button } from '@tc96/ui/button'
import {
  defineCollection,
  defineCollectionParts,
  PageMain,
  type RecordPreviewValue,
} from '@tc96/ui/patterns'
import { Stack } from '@tc96/ui/stack'
import { useState } from 'react'

const navigation: ShellNavGroup[] = [
  {
    items: [
      { href: '#entries', title: 'Lançamentos', active: true },
      { href: '#receivables', title: 'Contas a receber' },
      { href: '#statement', title: 'Extrato' },
      { href: '#payments', title: 'Pagamentos' },
    ],
    label: 'Financeiro',
  },
]

const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#finance', label: 'Financeiro' },
  { label: 'Lançamentos' },
]

// The page creates from its header and edits in the dialog: the list offers no create, export, selection, inline edit or saved preference.
const entriesView = defineCollection({
  ...financeEntriesDefinition,
  create: undefined,
  savePreference: false,
  selection: false,
})

const entriesParts = defineCollectionParts<
  typeof entriesView,
  FinancePartsOptions
>(entriesView, { ...financeEntriesParts, slots: undefined })

const readOnly = (entry: FinanceEntry): FinanceEntry => ({
  ...entry,
  canEdit: false,
  canEditAmount: false,
  canEditDue: false,
  canEditStatus: false,
})

/** Props of `EntriesTemplate`. Every list is prepared by the app: the page never fetches, filters, sorts or saves. */
export interface EntriesPreviewRecord {
  /** Lists Quitar in the more menu of the preview. */
  canSettle?: boolean
  /** Text under the preview title. */
  description?: string
  /** Id of the entry the record previews. */
  id: string
  /** Title of the preview. */
  title: string
  /** Values of the Honorários, Lançamentos and Registro groups. */
  value: RecordPreviewValue<FinanceRecordPreviewSchema>
}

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
  /** Props of the app shell, without the navigation, the breadcrumb and the content, which the page owns. */
  shell: Omit<
    AppShellInsetSidebarProps,
    'breadcrumbs' | 'children' | 'navigation'
  >
  /** Called with the values when the user saves the new entry. */
  onEntrySave: (values: FinanceRecordDialogEntryValues) => void
  /** Called with the new page when the user changes it. */
  onPageChange: (page: number) => void
  /** Called with the id of the previewed entry when the user chooses Quitar in the more menu, which lists it only for a record with `canSettle`. */
  onEntrySettle: (entryId: string) => void
  /** Number of pages of the entries list. */
  pageCount: number
  /** Current page of the entries list, starting at 1. */
  page: number
  /** Entries per page. */
  pageSize: number
  /** People who can own an entry in the list filters and cells. */
  owners: FinancePerson[]
  /** Props of the entry preview, without the open state, the record, the schema and the more menu, which the page owns. */
  preview?: Omit<
    RecordPreview1Props<FinanceRecordPreviewSchema>,
    | 'description'
    | 'moreActions'
    | 'onMoreAction'
    | 'onOpenChange'
    | 'open'
    | 'schema'
    | 'title'
    | 'value'
  >
  /** The preview data of every entry, matched to the list by id. */
  previewRecords: readonly EntriesPreviewRecord[]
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
 * The entries page of a finance app (Lançamentos): `AppShellInsetSidebar` with the finance navigation and a `PageMain` whose header holds the title and the
 * "Novo lançamento" action, and whose content is the summary cards and the entries list. Mounts `StatsFinance`,
 * `Finance` with the `entries` context, `RecordPreview1` with its finance schema and `FinanceRecordDialog`. The primary action opens the dialog and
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
  onEntrySave,
  onEntrySettle,
  onPageChange,
  owners,
  page,
  pageCount,
  pageSize,
  preview,
  previewRecords,
  shell,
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
    <AppShellInsetSidebar
      {...shell}
      breadcrumbs={breadcrumbs}
      navigation={navigation}
      scrollArea={false}
    >
      <PageMain
        header={
          <Stack align="center" direction="row" justify="between">
            <h1 className="font-semibold text-lg">Lançamentos</h1>
            <Button onClick={() => setDialogOpen(true)}>
              <PlusIcon />
              Novo lançamento
            </Button>
          </Stack>
        }
      >
        <Stack gap="4">
          <StatsFinance locale="pt-BR" summary={summary} />
          <Finance
            accounts={accounts}
            catalogs={{ owners }}
            context="entries"
            counts={counts}
            defaultState={{ page }}
            definition={entriesView}
            onAction={(action) => {
              if (action.type === 'open') setPreviewId(action.id)
            }}
            onStateChange={(next, change) => {
              if (change.type === 'page') onPageChange(next.page)
            }}
            pageCount={pageCount}
            pageSize={pageSize}
            parts={entriesParts}
            records={entries.map(readOnly)}
            total={total}
          />
        </Stack>
      </PageMain>
      <RecordPreview1
        {...preview}
        description={previewRecord?.description}
        moreActions={
          previewRecord?.canSettle ? [{ id: 'settle', label: 'Quitar' }] : []
        }
        onMoreAction={() => {
          if (previewId) onEntrySettle(previewId)
        }}
        onOpenChange={(open) => {
          if (!open) setPreviewId(null)
        }}
        open={previewId !== null}
        schema={financeRecordPreviewSchema}
        title={previewRecord?.title}
        value={previewRecord ? previewRecord.value : null}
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
    </AppShellInsetSidebar>
  )
}
