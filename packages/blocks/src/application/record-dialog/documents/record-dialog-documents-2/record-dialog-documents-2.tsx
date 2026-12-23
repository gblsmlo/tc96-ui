'use client'

import { LinkIcon } from '@phosphor-icons/react'
import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Button } from '@tc96/primitives/button'
import { useMemo, useState } from 'react'
import {
  recordDialogDocumentBody,
  recordDialogDocumentEditTexts,
  recordDialogDocumentUntitled,
} from '../../shared/document-labels'
import { documentRecordDialogSchema } from '../../shared/document-schema-ui'
import type { RecordDialogDocumentProps } from '../../shared/document-types'

/** The create and edit dialog of a document page: `RecordDialogForm` in the same readable layout as `RecordDialogDocuments1`, drawn from `documentRecordDialogSchema` (`shared/document-schema-ui.ts`), with the title and the rich text body and no property values under it. With `document` it edits that page (its title and body filled in, Editar documento, Salvar documento, and a copy link button when `onCopyLink` is passed); without it, it creates one. `onSave` receives the title, `Sem título` when left empty, and the body. Texts are pt-BR. It never saves and never fetches. */
export function RecordDialogDocuments2({
  document = null,
  locale = 'en-US',
  onCopyLink,
  onOpenChange,
  onSave,
  titleAncestor = 'Documentos',
  ...props
}: Readonly<RecordDialogDocumentProps>) {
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
      {...props}
      actions={
        document && onCopyLink ? (
          <Button
            aria-label={recordDialogDocumentEditTexts.copyLink}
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
        onSave({ body, title: values.title || recordDialogDocumentUntitled })
      }
      onOpenChange={(open) => {
        onOpenChange(open)
        if (!open) resetBody()
      }}
      schema={documentRecordDialogSchema}
      size="large"
      texts={
        document
          ? {
              submit: recordDialogDocumentEditTexts.submit,
              title: recordDialogDocumentEditTexts.title,
            }
          : undefined
      }
      titleAncestor={titleAncestor}
    >
      <RichTextEditor
        aria-label={recordDialogDocumentBody.label}
        defaultValue={body.length > 0 ? body : undefined}
        key={editorKey}
        locale={locale}
        onValueChange={(value) => {
          setBody(value)
          setBodyEdited(true)
        }}
        placeholder={recordDialogDocumentBody.placeholder}
      />
    </RecordDialogForm>
  )
}
