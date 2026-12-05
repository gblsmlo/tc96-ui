import { PlusIcon } from '@phosphor-icons/react'
import {
  LegalRecordDialog,
  type LegalRecordDialogProps,
} from '@tc96/ui/blocks/application/record-dialog/legal'
import {
  RecordPreview7,
  type RecordPreview7Props,
} from '@tc96/ui/blocks/application/record-preview/record-preview-7'
import {
  AppShellInsetSidebar,
  type AppShellInsetSidebarProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '@tc96/ui/blocks/application/shell/app-shell-inset-sidebar'
import { Legal, type LegalMattersProps } from '@tc96/ui/blocks/data/legal'
import { Button } from '@tc96/ui/button'
import { PageMain } from '@tc96/ui/patterns'
import { Stack } from '@tc96/ui/stack'
import { Text } from '@tc96/ui/text'
import { useState } from 'react'

const navigation: ShellNavGroup[] = [
  {
    items: [
      { href: '#matters', title: 'Processos', active: true },
      { href: '#deadlines', title: 'Prazos' },
      { href: '#publications', title: 'Publicações' },
      { href: '#contracts', title: 'Contratos' },
      { href: '#clients', title: 'Clientes' },
    ],
    label: 'Escritório',
  },
]

const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#office', label: 'Escritório' },
  { label: 'Processos' },
]

export interface MattersTemplateProps {
  /** Props of the app shell, without the navigation, the breadcrumb and the content, which the page owns. */
  shell: Omit<
    AppShellInsetSidebarProps,
    'breadcrumbs' | 'children' | 'navigation'
  >
  /** Props of the matters list, without `context`, `onOpen` and `onCreate`, which the page owns. Its `records` also feed the quick view: the previewed row is passed to `RecordPreview7` as is, and an id with no row opens the not-found state. */
  legal: Omit<LegalMattersProps, 'context' | 'onCreate' | 'onOpen'>
  /** Props of the quick view, without the open state, the record and the expand action, which the page owns. */
  preview: Omit<
    RecordPreview7Props,
    'onExpand' | 'onOpenChange' | 'open' | 'record'
  >
  /** Props of the "Novo processo" dialog, without `context`, `kind` and the open state, which the page owns. */
  dialog: Omit<
    LegalRecordDialogProps,
    'context' | 'kind' | 'onOpenChange' | 'open'
  >
  /** Called when the user chooses to expand the quick view into the full matter page. */
  onExpand?: (recordId: string) => void
}

/**
 * The matters page of a law office: `AppShellInsetSidebar` with the office navigation (Processos active) and a `PageMain` whose header holds the page title and a
 * "Novo processo" action, and whose content is the `Legal` block in the `matters` context. Activating a row opens
 * `RecordPreview7` for that matter; the header action opens `LegalRecordDialog`. The page keeps only UI state (the
 * previewed matter and the dialog); every list, option and handler comes through props.
 */
export function MattersTemplate({
  dialog,
  legal,
  onExpand,
  preview,
  shell,
}: Readonly<MattersTemplateProps>) {
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const previewRecord =
    legal.records.find((record) => record.id === previewedId) ?? null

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
                Processos
              </Text>
            </h1>
            <Button onClick={() => setDialogOpen(true)} size="sm">
              <PlusIcon />
              Novo processo
            </Button>
          </Stack>
        }
      >
        <Legal {...legal} context="matters" onOpen={setPreviewedId} />
      </PageMain>
      <RecordPreview7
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
      <LegalRecordDialog
        {...dialog}
        context="matters"
        kind="lawsuit"
        onOpenChange={setDialogOpen}
        onSave={async (values, meta) => {
          await dialog.onSave(values, meta)
          setDialogOpen(false)
        }}
        open={dialogOpen}
      />
    </AppShellInsetSidebar>
  )
}
