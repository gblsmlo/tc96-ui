import { PlusIcon } from '@phosphor-icons/react'
import {
  LegalRecordDialog,
  type LegalRecordDialogProps,
} from '@tc96/blocks/application/record-dialog/legal'
import {
  type MatterRecordPreviewSchema,
  matterRecordPreviewSchema,
  RecordPreview1,
  type RecordPreview1Props,
} from '@tc96/blocks/application/record-preview/record-preview-1'
import {
  AppShellInsetSidebar,
  type AppShellInsetSidebarProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '@tc96/blocks/application/shell/app-shell-inset-sidebar'
import {
  Legal,
  type LegalPhase,
  type LegalProps,
  legalMatterTakesPhase,
  legalParts,
} from '@tc96/blocks/data/legal'
import { PageFrame, type RecordPreviewValue } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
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

type LegalMattersProps = Extract<LegalProps, { context: 'matters' }>

type LegalMattersAction = Parameters<
  NonNullable<LegalMattersProps['onAction']>
>[0]

const { slots: _novo, ...mattersParts } = legalParts.matters

const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#office', label: 'Escritório' },
  { label: 'Processos' },
]

export interface MattersPreviewRecord {
  /** Text under the quick view title, such as the case number. */
  description?: string
  /** Id of the matter the record previews. */
  id: string
  /** Title of the quick view. */
  title: string
  /** Values of the Propriedades, Partes, Informações do processo, Honorários, Documentos and Registro groups. */
  value: RecordPreviewValue<MatterRecordPreviewSchema>
}

export interface MattersTemplateProps {
  /** Props of the app shell, without the navigation, the breadcrumb and the content, which the page owns. */
  shell: Omit<
    AppShellInsetSidebarProps,
    'breadcrumbs' | 'children' | 'navigation'
  >
  /** Props of the matters list, without `context` and `parts`, which the page owns. The page handles `open` itself and drops a Kanban move to an empty column or to a phase of the other kind; `onAction` gets every other action. */
  legal: Omit<LegalMattersProps, 'context' | 'parts'>
  /** Props of the quick view, without the open state, the record and the expand action, which the page owns. */
  preview: Omit<
    RecordPreview1Props<MatterRecordPreviewSchema>,
    | 'description'
    | 'onExpand'
    | 'onOpenChange'
    | 'open'
    | 'schema'
    | 'title'
    | 'value'
  >
  /** The quick-view records, matched to the matters by id; a matter with no entry opens the not-found state. */
  previewRecords: readonly MattersPreviewRecord[]
  /** Props of the "Novo processo" dialog, without `context`, `kind` and the open state, which the page owns. */
  dialog: Omit<
    LegalRecordDialogProps,
    'context' | 'kind' | 'onOpenChange' | 'open'
  >
  /** Called when the user chooses to expand the quick view into the full matter page. */
  onExpand?: (recordId: string) => void
}

/**
 * The matters page of a law office: `AppShellInsetSidebar` with the office navigation (Processos active) and a `PageFrame` whose header holds the page title and a
 * "Novo processo" action, and whose content is the `Legal` block in the `matters` context. Activating a row opens
 * `RecordPreview1` with its matter schema (Propriedades, Partes, Informações do processo, Honorários, Documentos, Registro) for that matter; the header action opens `LegalRecordDialog`. The page keeps only UI state (the
 * previewed matter and the dialog); every list, option and handler comes through props.
 */
export function MattersTemplate({
  dialog,
  legal,
  onExpand,
  preview,
  previewRecords,
  shell,
}: Readonly<MattersTemplateProps>) {
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const previewRecord =
    previewRecords.find((record) => record.id === previewedId) ?? null

  const acceptsMove = (id: string, groupBy: string, to: string | null) => {
    if (to === null) return false
    if (groupBy !== 'stage') return true
    const matter = legal.records.find((record) => record.id === id)
    const phase = (legal.catalogs?.phases as readonly LegalPhase[]).find(
      (option) => option.id === to,
    )
    return Boolean(matter && phase && legalMatterTakesPhase(matter, phase))
  }

  const handleAction = (action: LegalMattersAction) => {
    if (action.type === 'open') {
      setPreviewedId(action.id)
      return
    }
    if (
      action.type === 'move' &&
      !acceptsMove(action.id, action.groupBy, action.to)
    )
      return
    legal.onAction?.(action)
  }

  return (
    <AppShellInsetSidebar
      {...shell}
      breadcrumbs={breadcrumbs}
      navigation={navigation}
      scrollArea={false}
    >
      <PageFrame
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
        <Legal
          {...legal}
          context="matters"
          onAction={handleAction}
          parts={mattersParts}
        />
      </PageFrame>
      <RecordPreview1
        {...preview}
        description={previewRecord?.description}
        onExpand={
          onExpand && previewedId ? () => onExpand(previewedId) : undefined
        }
        onOpenChange={(open) => {
          if (!open) setPreviewedId(null)
        }}
        open={previewedId !== null}
        schema={matterRecordPreviewSchema}
        title={previewRecord?.title}
        value={previewRecord ? previewRecord.value : null}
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
