import { PlusIcon } from '@phosphor-icons/react'
import {
  LegalRecordDialog,
  type LegalRecordDialogProps,
} from '@tc96/ui/blocks/application/record-dialog/legal'
import {
  RecordPreview7,
  type RecordPreview7Props,
  type RecordPreview7Record,
} from '@tc96/ui/blocks/application/record-preview/record-preview-7'
import { Legal, type LegalMattersProps } from '@tc96/ui/blocks/data/legal'
import { Button } from '@tc96/ui/button'
import { PageWithSidebar } from '@tc96/ui/patterns'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@tc96/ui/sidebar'
import { Stack } from '@tc96/ui/stack'
import { Text } from '@tc96/ui/text'
import { useState } from 'react'

const navigation = [
  { href: '#matters', label: 'Processos' },
  { href: '#deadlines', label: 'Prazos' },
  { href: '#publications', label: 'Publicações' },
  { href: '#contracts', label: 'Contratos' },
  { href: '#clients', label: 'Clientes' },
] as const

export interface MattersTemplateProps {
  /** Props of the matters list, without `context`, `onOpen` and `onCreate`, which the page owns. */
  legal: Omit<LegalMattersProps, 'context' | 'onCreate' | 'onOpen'>
  /** Props of the quick view, without the open state, the record and the expand action, which the page owns. */
  preview: Omit<
    RecordPreview7Props,
    'onExpand' | 'onOpenChange' | 'open' | 'record'
  >
  /** The quick-view records, matched to the list rows by id; a row with no entry opens the not-found state. */
  previewRecords: readonly RecordPreview7Record[]
  /** Props of the "Novo processo" dialog, without `context`, `kind` and the open state, which the page owns. */
  dialog: Omit<
    LegalRecordDialogProps,
    'context' | 'kind' | 'onOpenChange' | 'open'
  >
  /** Called when the user chooses to expand the quick view into the full matter page. */
  onExpand?: (recordId: string) => void
}

/**
 * The matters page of a law office: `PageWithSidebar` with the office navigation (Processos active), the page title and a
 * "Novo processo" action in the header, and the `Legal` block in the `matters` context as content. Activating a row opens
 * `RecordPreview7` for that matter; the header action opens `LegalRecordDialog`. The page keeps only UI state (the
 * previewed matter and the dialog); every list, option and handler comes through props.
 */
export function MattersTemplate({
  dialog,
  legal,
  onExpand,
  preview,
  previewRecords,
}: Readonly<MattersTemplateProps>) {
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const previewRecord =
    previewRecords.find((record) => record.id === previewedId) ?? null

  return (
    <PageWithSidebar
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
      sidebar={
        <SidebarGroup>
          <SidebarGroupLabel>Escritório</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={item.href === '#matters'}
                    render={<span />}
                  >
                    <a
                      aria-current={
                        item.href === '#matters' ? 'page' : undefined
                      }
                      href={item.href}
                    >
                      {item.label}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      }
    >
      <Legal {...legal} context="matters" onOpen={setPreviewedId} />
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
    </PageWithSidebar>
  )
}
