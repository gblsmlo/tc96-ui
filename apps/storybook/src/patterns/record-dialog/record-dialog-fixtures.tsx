import { ArrowsOutSimpleIcon, GitBranchIcon } from '@phosphor-icons/react'
import {
  defineRecordDialog,
  extendRecordDialog,
  PersonProperty,
  type PropertyOption,
  RecordDialog,
  type RecordDialogBodyWidth,
  RecordDialogBarShell,
  RecordDialogCreateMore,
  type RecordDialogDefinition,
  RecordDialogForm,
  type RecordDialogFormProps,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  type RecordDialogProps,
  RecordDialogRowShell,
  type RecordDialogSize,
  RecordGroupRow,
  RichTextEditor,
  SelectProperty,
  TextProperty,
  useRecordDraft,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import {
  createPriorityOptions,
  createStatusOptions,
  enVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { type ReactNode, useEffect, useState } from 'react'
import { sleep } from '../../test-utils/sleep'
import { richTextEditorPtBr } from '../../vocabulary/pt-br/patterns/rich-text-editor.ts'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'
import { ptBRPropertyLabels } from '../properties/properties-labels.ts'

const statusOptions: PropertyOption[] = createStatusOptions(
  ['backlog', 'todo', 'in-progress', 'done', 'canceled'],
  enVocabularyLabels.status,
)

const priorityOptions: PropertyOption[] = createPriorityOptions(
  ['none', 'urgent', 'high', 'medium', 'low'],
  enVocabularyLabels.priority,
)

const people = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
]

const projectStatuses = ['backlog', 'todo', 'in-progress', 'done'] as const

const projectPriorities = ['urgent', 'high', 'medium', 'low'] as const

const projectProperties = [
  {
    icon: 'status',
    id: 'status',
    kind: 'select',
    label: propertyLabels.status,
    options: projectStatuses.map((value) => ({
      appearance: { kind: 'status' as const, value },
      label: statusLabels[value],
      value,
    })),
  },
  {
    allowEmpty: true,
    icon: 'priority',
    id: 'priority',
    kind: 'select',
    label: propertyLabels.priority,
    options: projectPriorities.map((value) => ({
      appearance: { kind: 'priority' as const, value },
      label: priorityLabels[value],
      value,
    })),
  },
  {
    icon: 'person',
    id: 'leadId',
    kind: 'person',
    label: 'Lead',
    options: people,
  },
  {
    icon: 'link',
    id: 'repository',
    kind: 'text',
    label: 'Repositório',
  },
  {
    allowClear: true,
    icon: 'schedule',
    id: 'startAt',
    kind: 'date',
    label: propertyLabels.start,
  },
  {
    allowClear: true,
    icon: 'due',
    id: 'targetAt',
    kind: 'date',
    label: propertyLabels.dueDate,
  },
] as const

const projectTexts = {
  cancel: enVocabularyLabels.collection.cancel,
  createMore: 'Create more',
  moreProperties: 'More properties',
  submit: 'Create project',
  submitting: 'Creating',
  title: 'New project',
  titleRequired: 'Give the project a title.',
} as const

const projectHeadline = {
  title: {
    label: 'Project title',
    placeholder: 'Project title',
    required: true,
  },
  description: { label: 'Description', placeholder: 'Add description...' },
} as const

export const projectRecordDialogSchema = defineRecordDialog({
  key: 'project',
  headline: projectHeadline,
  properties: projectProperties,
  defaults: ['status', 'priority', 'leadId'],
  createMore: true,
  texts: projectTexts,
})

const projectBriefRecordDialogSchema = defineRecordDialog({
  key: 'project-brief',
  headline: { title: projectHeadline.title },
  properties: projectProperties,
  defaults: ['status', 'priority', 'leadId'],
  texts: projectTexts,
})

const projectDetailsRecordDialogSchema = defineRecordDialog({
  key: 'project-details',
  properties: projectProperties,
  defaults: ['status', 'priority', 'leadId', 'repository'],
  texts: {
    ...projectTexts,
    description: 'Fill in the project before it goes live.',
  },
})

const renameDocumentRecordDialogSchema = defineRecordDialog({
  key: 'rename-document',
  properties: [],
  defaults: [],
  texts: {
    cancel: enVocabularyLabels.collection.cancel,
    description: 'Choose the new name of the document.',
    submit: 'Rename',
    submitting: 'Renaming',
    title: 'Rename document',
  },
})

export interface RecordDialogStoryArgs {
  bodyWidth?: RecordDialogBodyWidth
  cancelLabel?: string
  createMore?: boolean
  description?: string
  errorMessage?: string
  headline: boolean
  headlineDescription: boolean
  properties?: boolean
  size?: RecordDialogSize
  stretchBody?: boolean
  submitDisabled?: boolean
  submitLabel: string
  submitOnModEnter?: boolean
  submittingLabel: string
  title: string
  titleAncestor?: string
  topActions?: boolean
}

export const recordDialogArgs: RecordDialogStoryArgs = {
  cancelLabel: 'Cancel',
  headline: true,
  headlineDescription: true,
  submitLabel: 'Create project',
  submittingLabel: 'Creating',
  title: 'New project',
  titleAncestor: 'Projects',
}

type SchemaRecordDialogProps<S extends RecordDialogDefinition> = Omit<
  RecordDialogFormProps<S>,
  'onCreate' | 'onOpenChange' | 'open'
> & {
  onCreate?: RecordDialogFormProps<S>['onCreate']
  trigger?: string
}

function SchemaRecordDialog<S extends RecordDialogDefinition>({
  onCreate,
  trigger,
  ...props
}: Readonly<SchemaRecordDialogProps<S>>) {
  const [open, setOpen] = useState(true)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        {trigger ?? props.schema.texts.title}
      </Button>
      <RecordDialogForm
        {...props}
        onCreate={onCreate ?? (() => sleep(1000))}
        onOpenChange={setOpen}
        open={open}
      />
    </>
  )
}

export const InlinePropertiesDialog = () => (
  <SchemaRecordDialog
    layout="inline"
    schema={projectRecordDialogSchema}
    titleAncestor="Projects"
  />
)

export const RowPropertiesDialog = () => (
  <SchemaRecordDialog
    defaultVisible={['status', 'priority', 'leadId', 'repository']}
    layout="row"
    schema={projectRecordDialogSchema}
    titleAncestor="Projects"
  />
)

export const PropertyBarOverBodyDialog = () => (
  <SchemaRecordDialog
    bodyWidth="readable"
    layout="bar"
    schema={projectBriefRecordDialogSchema}
    size="large"
    titleAncestor="Projects"
  >
    <RichTextEditor
      {...richTextEditorPtBr}
      aria-label="Project brief"
      placeholder="Write the brief"
    />
  </SchemaRecordDialog>
)

export const ReadableDialog = () => (
  <SchemaRecordDialog
    bodyWidth="readable"
    layout="inline"
    schema={projectBriefRecordDialogSchema}
    size="large"
    titleAncestor="Projects"
  >
    <RichTextEditor
      {...richTextEditorPtBr}
      aria-label="Project brief"
      placeholder="Write the brief"
    />
  </SchemaRecordDialog>
)

export const DescriptionOverBodyDialog = () => (
  <SchemaRecordDialog
    layout="row"
    schema={projectDetailsRecordDialogSchema}
    titleAncestor="Projects"
  />
)

const currentDocumentName = 'Service agreement.pdf'

export const RenameDocumentDialog = ({
  breadcrumb = false,
}: Readonly<{ breadcrumb?: boolean }>) => {
  const [name, setName] = useState(currentDocumentName)

  return (
    <SchemaRecordDialog
      onCreate={() => sleep(1000)}
      schema={renameDocumentRecordDialogSchema}
      size="small"
      title={breadcrumb ? currentDocumentName : undefined}
      titleAncestor={breadcrumb ? 'Documents' : undefined}
      trigger="Rename document"
    >
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input
          name="name"
          onChange={(event) => setName(event.target.value)}
          value={name}
        />
      </Field>
    </SchemaRecordDialog>
  )
}

export interface ComposedRecordDialogProps extends RecordDialogStoryArgs {
  children?: ReactNode
  keepOpenOnSuccess?: boolean
  onCreateMoreChange?: (checked: boolean) => void
  onOpenAsPage?: () => void
  onOpenChange?: (open: boolean) => void
  onSubmit?: RecordDialogProps['onSubmit']
  onTitleChange?: (title: string) => void
  open?: boolean
}

const ProjectPropertyBar = () => {
  const [lead, setLead] = useState<string | null>(null)
  const [priority, setPriority] = useState('none')
  const [status, setStatus] = useState('todo')

  return (
    <>
      <SelectProperty
        ariaLabel="Status"
        onValueChange={(value) => setStatus(value ?? 'todo')}
        options={statusOptions}
        value={status}
        variant="plain"
      />
      <SelectProperty
        ariaLabel="Priority"
        onValueChange={(value) => setPriority(value ?? 'none')}
        options={priorityOptions}
        value={priority}
        variant="plain"
      />
      <PersonProperty
        ariaLabel="Lead"
        onValueChange={setLead}
        options={people}
        placeholder="Lead"
        value={lead}
        variant="plain"
      />
    </>
  )
}

export const ComposedRecordDialog = ({
  bodyWidth,
  cancelLabel,
  children,
  createMore,
  description,
  errorMessage,
  headline,
  headlineDescription,
  keepOpenOnSuccess,
  onCreateMoreChange,
  onOpenAsPage,
  onOpenChange,
  onSubmit,
  onTitleChange,
  open: controlledOpen,
  properties,
  size,
  stretchBody,
  submitDisabled,
  submitLabel,
  submitOnModEnter,
  submittingLabel,
  title,
  titleAncestor,
  topActions,
}: Readonly<ComposedRecordDialogProps>) => {
  const [open, setOpen] = useState(true)
  const [recordTitle, setRecordTitle] = useState('')
  const [keepOpen, setKeepOpen] = useState(false)

  const save = async () => {
    await sleep(1000)
    if (keepOpen) setRecordTitle('')
    return true
  }

  const headlineField = headline ? (
    <RecordDialogHeadline
      descriptionLabel={headlineDescription ? 'Description' : undefined}
      descriptionPlaceholder="Add description..."
      onTitleChange={(next) => {
        setRecordTitle(next)
        onTitleChange?.(next)
      }}
      title={recordTitle}
      titleLabel="Project title"
      titlePlaceholder="Project title"
    />
  ) : null
  const body =
    headlineField || children ? (
      <>
        {headlineField}
        {children}
      </>
    ) : null

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        {title}
      </Button>
      <RecordDialog
        actions={
          topActions ? (
            <Button
              aria-label="Open as page"
              onClick={onOpenAsPage}
              size="icon"
              variant="ghost"
            >
              <ArrowsOutSimpleIcon aria-hidden />
            </Button>
          ) : undefined
        }
        bodyWidth={bodyWidth}
        cancelLabel={cancelLabel}
        description={description}
        errorMessage={errorMessage}
        footerStart={
          createMore ? (
            <RecordDialogCreateMore
              checked={keepOpen}
              label="Create more"
              onCheckedChange={(checked) => {
                setKeepOpen(checked)
                onCreateMoreChange?.(checked)
              }}
            />
          ) : undefined
        }
        keepOpenOnSuccess={keepOpenOnSuccess ?? (createMore && keepOpen)}
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) setRecordTitle('')
          onOpenChange?.(next)
        }}
        onSubmit={onSubmit ?? save}
        open={controlledOpen ?? open}
        properties={properties ? <ProjectPropertyBar /> : undefined}
        size={size}
        stretchBody={stretchBody}
        submitDisabled={submitDisabled}
        submitLabel={submitLabel}
        submitOnModEnter={submitOnModEnter}
        submittingLabel={submittingLabel}
        title={title}
        titleAncestor={titleAncestor}
      >
        {body}
      </RecordDialog>
    </>
  )
}

export interface ProjectDraft {
  lead: string | null
  priority: string
  repository: string | null
  status: string
  title: string
}

interface FormationProps {
  onChange?: (patch: Partial<ProjectDraft>) => void
}

const useProjectProperties = (onChange?: FormationProps['onChange']) => {
  const [draft, setDraft] = useState<ProjectDraft>({
    lead: null,
    priority: 'none',
    repository: null,
    status: 'todo',
    title: '',
  })

  const update = (patch: Partial<ProjectDraft>) => {
    setDraft((current) => ({ ...current, ...patch }))
    onChange?.(patch)
  }

  const status = (
    <SelectProperty
      ariaLabel="Status"
      onValueChange={(value) => update({ status: value ?? 'todo' })}
      options={statusOptions}
      value={draft.status}
    />
  )
  const priority = (
    <SelectProperty
      ariaLabel="Priority"
      onValueChange={(value) => update({ priority: value ?? 'none' })}
      options={priorityOptions}
      value={draft.priority}
    />
  )
  const lead = (
    <PersonProperty
      ariaLabel="Lead"
      onValueChange={(value) => update({ lead: value })}
      options={people}
      placeholder="Lead"
      value={draft.lead}
    />
  )
  const repository = (
    <TextProperty
      ariaLabel="Repository"
      editing="inline"
      icon={GitBranchIcon}
      onCommit={(value) => update({ repository: value })}
      value={draft.repository}
      labels={{ ...ptBRPropertyLabels.text, fallback: 'Add repository' }}
    />
  )

  return { lead, priority, repository, status }
}

export const InlinePropertiesFormation = ({
  onChange,
}: Readonly<FormationProps>) => {
  const { lead, priority, status } = useProjectProperties(onChange)

  return (
    <RecordDialogInlineShell>
      {status}
      {priority}
      {lead}
    </RecordDialogInlineShell>
  )
}

export const RowPropertiesFormation = ({
  onChange,
}: Readonly<FormationProps>) => {
  const { lead, priority, repository, status } = useProjectProperties(onChange)

  return (
    <RecordDialogRowShell>
      <RecordGroupRow label="Status">{status}</RecordGroupRow>
      <RecordGroupRow label="Priority">{priority}</RecordGroupRow>
      <RecordGroupRow label="Lead">{lead}</RecordGroupRow>
      <RecordGroupRow label="Repository">{repository}</RecordGroupRow>
    </RecordDialogRowShell>
  )
}

export const PropertyBarOverBodyFormation = () => (
  <RecordDialogBarShell bar={<ProjectPropertyBar />}>
    <RichTextEditor
      {...richTextEditorPtBr}
      aria-label="Project brief"
      placeholder="Write the brief"
    />
  </RecordDialogBarShell>
)

export const DescriptionOverBodyFormation = ({
  onChange,
}: Readonly<FormationProps>) => {
  const { lead, priority, repository, status } = useProjectProperties(onChange)

  return (
    <div>
      <RecordGroupRow label="Status">{status}</RecordGroupRow>
      <RecordGroupRow label="Priority">{priority}</RecordGroupRow>
      <RecordGroupRow label="Lead">{lead}</RecordGroupRow>
      <RecordGroupRow label="Repository">{repository}</RecordGroupRow>
    </div>
  )
}

export const SessionHarness = ({
  ending,
  ...props
}: ComposedRecordDialogProps & { ending: 'close' | 'unmount' }) => {
  const [open, setOpen] = useState(true)
  const [mounted, setMounted] = useState(true)

  return (
    <>
      <button onClick={() => setOpen(true)} type="button">
        Reopen
      </button>
      {mounted ? (
        <ComposedRecordDialog
          {...props}
          topActions
          onOpenAsPage={() =>
            ending === 'unmount' ? setMounted(false) : setOpen(false)
          }
          open={open}
        />
      ) : null}
    </>
  )
}

export const OpenerHarness = (props: ComposedRecordDialogProps) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(true)} type="button">
        Open project dialog
      </button>
      <ComposedRecordDialog
        {...props}
        onOpenChange={(next) => {
          props.onOpenChange?.(next)
          setOpen(next)
        }}
        open={open}
      />
    </>
  )
}

export const DraftHarness = ({
  onSave,
  ...props
}: ComposedRecordDialogProps & {
  onSave: (values: Partial<ProjectDraft>) => void
}) => {
  const { latest, update } = useRecordDraft<Partial<ProjectDraft>>({})

  return (
    <ComposedRecordDialog
      {...props}
      onSubmit={() => {
        onSave(latest.current)
        return true
      }}
      onTitleChange={(title) => {
        props.onTitleChange?.(title)
        update({ title })
      }}
    >
      <RowPropertiesFormation onChange={update} />
    </ComposedRecordDialog>
  )
}

export const emptyValueSchema = extendRecordDialog(projectRecordDialogSchema, {
  change: { texts: { emptyValue: 'Sem {property}' } },
})

export const discardRecordDialogSchema = extendRecordDialog(
  projectRecordDialogSchema,
  {
    change: {
      texts: {
        discardCancel: 'Keep editing',
        discardConfirm: 'Discard',
        discardDescription: 'What you wrote will be lost.',
        discardTitle: 'Discard the project?',
      },
    },
  },
)

type ProjectRowsDialogProps = Partial<
  SchemaRecordDialogProps<RecordDialogDefinition>
>

export const ProjectRowsDialog = (props: Readonly<ProjectRowsDialogProps>) => (
  <SchemaRecordDialog
    layout="row"
    schema={projectRecordDialogSchema}
    {...props}
  />
)

export const LateStoredChoiceDialog = () => {
  const [stored, setStored] = useState<readonly string[]>()
  useEffect(() => setStored(['targetAt', 'status']), [])
  return <ProjectRowsDialog defaultVisible={stored} />
}
