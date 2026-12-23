import {
  type RecordDialogDefinition,
  RecordDialogForm,
  type RecordDialogFormProps,
  RichTextEditor,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { useState } from 'react'
import { sleep } from '../../test-utils/sleep'
import {
  projectBriefRecordDialogSchema,
  projectDetailsRecordDialogSchema,
  projectRecordDialogSchema,
  renameDocumentRecordDialogSchema,
} from './project-record'
import { richTextEditorPtBr } from '../../vocabulary/pt-br/patterns/rich-text-editor.ts'

export type SchemaRecordDialogProps<S extends RecordDialogDefinition> = Omit<
  RecordDialogFormProps<S>,
  'onCreate' | 'onOpenChange' | 'open'
> & {
  onCreate?: RecordDialogFormProps<S>['onCreate']
  trigger?: string
}

export function SchemaRecordDialog<S extends RecordDialogDefinition>({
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
