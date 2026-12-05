import { PlusIcon } from '@phosphor-icons/react'
import {
  RecordDialog3,
  type RecordDialog3Props,
} from '@tc96/ui/blocks/application/record-dialog/record-dialog-3'
import {
  RecordPreview3,
  type RecordPreview3Props,
  type RecordPreview3Record,
} from '@tc96/ui/blocks/application/record-preview/record-preview-3'
import {
  AppShellInsetSidebar,
  type AppShellInsetSidebarProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '@tc96/ui/blocks/application/shell/app-shell-inset-sidebar'
import { Crm, type CrmLeadsProps } from '@tc96/ui/blocks/data/crm'
import { Button } from '@tc96/ui/button'
import { PageMain } from '@tc96/ui/patterns'
import { Stack } from '@tc96/ui/stack'
import { Text } from '@tc96/ui/text'
import { useState } from 'react'

const navigation: ShellNavGroup[] = [
  {
    items: [
      { href: '#deals', title: 'Negócios', active: true },
      { href: '#contacts', title: 'Contatos' },
      { href: '#companies', title: 'Empresas' },
      { href: '#activities', title: 'Atividades' },
    ],
    label: 'CRM',
  },
]

const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#crm', label: 'CRM' },
  { label: 'Negócios' },
]

export interface DealsTemplateProps {
  /** Props of the app shell, without the navigation, the breadcrumb and the content, which the page owns. */
  shell: Omit<
    AppShellInsetSidebarProps,
    'breadcrumbs' | 'children' | 'navigation'
  >
  /** Props of the deals board and table, without `onCreate` and `onOpen`, which the page owns. */
  crm: Omit<CrmLeadsProps, 'onCreate' | 'onOpen'>
  /** Props of the quick view, without the open state, the record and the expand action, which the page owns. */
  preview: Omit<
    RecordPreview3Props,
    'onExpand' | 'onOpenChange' | 'open' | 'record'
  >
  /** The quick-view records, matched to the deals by id; a deal with no entry opens the not-found state. */
  previewRecords: readonly RecordPreview3Record[]
  /** Props of the "Novo negócio" dialog, without the open state, which the page owns. */
  dialog: Omit<RecordDialog3Props, 'onOpenChange' | 'open'>
  /** Called when the user chooses to expand the quick view into the full deal page. */
  onExpand?: (recordId: string) => void
}

/**
 * The deals page of a sales team: `AppShellInsetSidebar` with the CRM navigation (Negócios active) and a `PageMain` whose header holds the page title and a
 * "Novo negócio" action, and whose content is the `Crm` block in its `leads` context (a board with one column per stage, or a table).
 * Activating a deal opens `RecordPreview3` for it; the header action opens `RecordDialog3`. The page keeps only UI state
 * (the previewed deal and the dialog); every list, option and handler comes through props.
 */
export function DealsTemplate({
  crm,
  dialog,
  onExpand,
  preview,
  previewRecords,
  shell,
}: Readonly<DealsTemplateProps>) {
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const previewRecord =
    previewRecords.find((record) => record.id === previewedId) ?? null

  return (
    <AppShellInsetSidebar
      {...shell}
      breadcrumbs={breadcrumbs}
      navigation={navigation}
      scrollArea={false}
    >
      <PageMain
        header={
          <Stack align="center" className="justify-between" direction="row">
            <h1>
              <Text size="lg" weight="semibold">
                Negócios
              </Text>
            </h1>
            <Button onClick={() => setDialogOpen(true)} size="sm">
              <PlusIcon />
              Novo negócio
            </Button>
          </Stack>
        }
      >
        <Crm context="leads" {...crm} onOpen={setPreviewedId} />
      </PageMain>
      <RecordPreview3
        {...preview}
        onExpand={
          onExpand && previewedId ? () => onExpand(previewedId) : undefined
        }
        onOpenChange={(open) => {
          if (!open) setPreviewedId(null)
        }}
        open={previewedId !== null}
        record={previewRecord}
      />
      <RecordDialog3
        {...dialog}
        onCreate={async (values) => {
          await dialog.onCreate(values)
          setDialogOpen(false)
        }}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
      />
    </AppShellInsetSidebar>
  )
}
