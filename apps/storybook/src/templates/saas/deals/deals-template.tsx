import { PlusIcon } from '@phosphor-icons/react'
import {
  RecordDialogLeads1,
  type RecordDialogLeads1Props,
} from '@tc96/blocks/application/record-dialog/leads/record-dialog-leads-1'
import {
  RecordPreview1,
  type RecordPreview1Props,
  type RecordPreview1TaskSchema,
  recordPreview1TaskSchema,
} from '@tc96/blocks/application/record-preview/record-preview-1'
import {
  AppShellInsetSidebar,
  type AppShellInsetSidebarProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '../../shell/app-shell-inset-sidebar'
import {
  Crm,
  type CrmLeadsProps,
  crmLeadsDefinition,
} from '@tc96/blocks/data/crm'
import { PageFrame, type RecordPreviewValue } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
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

// extendCollection cannot remove `create` or `selection`: the page owns "Novo negócio" and selects nothing.
const {
  create: _create,
  selection: _selection,
  ...dealsView
} = crmLeadsDefinition

const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#crm', label: 'CRM' },
  { label: 'Negócios' },
]

export interface DealsPreviewRecord {
  /** Text under the quick view title. */
  description?: string
  /** Id of the deal the record previews. */
  id: string
  /** Title of the quick view. */
  title: string
  /** Values of the Propriedades, Agenda and Registro groups. */
  value: RecordPreviewValue<RecordPreview1TaskSchema>
}

export interface DealsTemplateProps {
  /** Props of the app shell, without the navigation, the breadcrumb and the content, which the page owns. */
  shell: Omit<
    AppShellInsetSidebarProps,
    'breadcrumbs' | 'children' | 'navigation'
  >
  /** Props of the deals board and table, without the context and the definition, which the page owns; an `open` action opens the quick view and never reaches `onAction`. */
  crm: Omit<CrmLeadsProps<typeof dealsView>, 'context' | 'definition'>
  /** Props of the quick view, without the open state, the record and the expand action, which the page owns. */
  preview: Omit<
    RecordPreview1Props<RecordPreview1TaskSchema>,
    | 'description'
    | 'onExpand'
    | 'onOpenChange'
    | 'open'
    | 'schema'
    | 'title'
    | 'value'
  >
  /** The quick-view records, matched to the deals by id; a deal with no entry opens the not-found state. */
  previewRecords: readonly DealsPreviewRecord[]
  /** Props of the "Novo negócio" dialog, without the open state, which the page owns. */
  dialog: Omit<RecordDialogLeads1Props, 'onOpenChange' | 'open'>
  /** Called when the user chooses to expand the quick view into the full deal page. */
  onExpand?: (recordId: string) => void
}

/**
 * The deals page of a sales team: `AppShellInsetSidebar` with the CRM navigation (Negócios active) and a `PageFrame` whose header holds the page title and a
 * "Novo negócio" action, and whose content is the `Crm` block in its `leads` context (a board with one column per stage, or a table).
 * Activating a deal opens `RecordPreview1` with its task schema (Propriedades, Agenda, Registro) for it; the header action opens `RecordDialogLeads1`. The page keeps only UI state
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
      <PageFrame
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
        <Crm
          context="leads"
          {...crm}
          definition={dealsView}
          onAction={(action) => {
            if (action.type === 'open') setPreviewedId(action.id)
            else crm.onAction?.(action)
          }}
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
        schema={recordPreview1TaskSchema}
        title={previewRecord?.title}
        value={previewRecord ? previewRecord.value : null}
      />
      <RecordDialogLeads1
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
