'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { LinkIcon } from '@phosphor-icons/react'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Button } from '@tc96/primitives/button'
import { useMemo, useState } from 'react'
import { defaultRecordDialogDocumentLabels } from '../../shared/record-dialog/document-labels'
import {
  type DocumentRecordDialogSchema,
  documentRecordDialogSchema,
} from '../../shared/record-dialog/document-schema-ui'
import type { RecordDialogDocumentProps } from '../../shared/record-dialog/document-types'

/** The create and edit dialog of a document page: `RecordDialogForm` in the same readable layout as `RecordDialogDocuments1`, drawn from `documentRecordDialogSchema` (`shared/document-schema-ui.ts`), with the title and the rich text body and no property values under it. With `document` it edits that page (its title and body filled in, Edit document, Save document, and a copy link button when `onCopyLink` is passed); without it, it creates one. `onSave` receives the title, `Untitled` when left empty, and the body. Texts are English. It never saves and never fetches. */
export function RecordDialogDocuments2({
  document = null,
  editorLabels,
  labels,
  locale: localeProp,
  onCopyLink,
  onOpenChange,
  onSave,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogDocumentProps>) {
  const locale = useLocaleTag(localeProp)
  const texts = { ...defaultRecordDialogDocumentLabels, ...labels }
  const [shownDocument, setShownDocument] = useState(document)
  const [body, setBody] = useState<RichTextValue>(document?.body ?? [])
  const [editorKey, setEditorKey] = useState(0)
  const [bodyEdited, setBodyEdited] = useState(false)

  const resetBody = () => {
    setBody(document?.body ?? [])
    setBodyEdited(false)
    setEditorKey((key) => key + 1)
  }

  if (document !== shownDocument) {
    setShownDocument(document)
    resetBody()
  }

  const defaultValues = useMemo(
    () => (document ? { title: document.title } : undefined),
    [document],
  )

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      actions={
        document && onCopyLink ? (
          <Button
            aria-label={texts.copyLink}
            onClick={() => onCopyLink(document.id)}
            size="icon"
            variant="ghost"
          >
            <LinkIcon aria-hidden />
          </Button>
        ) : undefined
      }
      bodyWidth="readable"
      defaultValues={defaultValues}
      dirty={bodyEdited}
      layout="inline"
      locale={locale}
      onCreate={(values) =>
        onSave({ body, title: values.title || texts.untitled })
      }
      onOpenChange={(open) => {
        onOpenChange(open)
        if (!open) resetBody()
      }}
      schema={
        (schema as DocumentRecordDialogSchema | undefined) ??
        documentRecordDialogSchema
      }
      size="large"
      texts={
        document
          ? {
              submit: texts.editSubmit,
              title: texts.editTitle,
            }
          : undefined
      }
      titleAncestor={titleAncestor}
    >
      <RichTextEditor
        {...editorLabels}
        aria-label={texts.bodyLabel}
        defaultValue={body.length > 0 ? body : undefined}
        key={editorKey}
        locale={locale}
        onValueChange={(value) => {
          setBody(value)
          setBodyEdited(true)
        }}
        placeholder={texts.bodyPlaceholder}
      />
    </RecordDialogForm>
  )
}
