'use client'

import { LinkIcon } from '@phosphor-icons/react'
import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Button } from '@tc96/primitives/button'
import { useMemo, useState } from 'react'
import {
  recordDialogNoteBody,
  recordDialogNoteEditTexts,
  resolveRecordDialogNoteDisplayLabels,
} from '../../shared/note-labels'
import { noteRecordDialogSchema } from '../../shared/note-schema-ui'
import type { RecordDialogNoteProps } from '../../shared/note-types'
import {
  recordDialogNoteDefaults,
  recordDialogNoteValues,
} from '../../shared/note-values'

/** The create and edit dialog of a note: `RecordDialogForm` in its inline layout, drawn from `noteRecordDialogSchema` (`shared/note-schema-ui.ts`, the file to edit): the title, the rich text body, and the values as `badge`s side by side at the foot of the body. Status, Prioridade and Responsável show first. With `note` it edits that note (its values and body filled in, Editar nota, Salvar nota, and a copy link button when `onCopyLink` is passed); without it, it creates one. The body is not part of the schema: `onSave` receives it as `body` next to the other values. Labels and icons come from the vocabulary; texts are pt-BR. It never saves and never fetches. */
export function RecordDialogDocuments1({
  displayLabels,
  locale = 'en-US',
  note = null,
  onCopyLink,
  onOpenChange,
  onSave,
  titleAncestor = 'Notas',
  ...props
}: Readonly<RecordDialogNoteProps>) {
  const [shownNote, setShownNote] = useState(note)
  const [body, setBody] = useState<RichTextValue>(note?.body ?? [])
  const [editorKey, setEditorKey] = useState(0)

  const resetBody = () => {
    setBody(note?.body ?? [])
    setEditorKey((key) => key + 1)
  }

  if (note !== shownNote) {
    setShownNote(note)
    resetBody()
  }

  const defaultValues = useMemo(() => recordDialogNoteDefaults(note), [note])

  return (
    <RecordDialogForm
      {...props}
      actions={
        note && onCopyLink ? (
          <Button
            aria-label={recordDialogNoteEditTexts.copyLink}
            onClick={() => onCopyLink(note.id)}
            size="icon"
            variant="ghost"
          >
            <LinkIcon aria-hidden />
          </Button>
        ) : undefined
      }
      bodyWidth="readable"
      defaultValues={defaultValues}
      displayLabels={resolveRecordDialogNoteDisplayLabels(displayLabels)}
      layout="inline"
      locale={locale}
      onCreate={(values) => onSave(recordDialogNoteValues(values, body))}
      onOpenChange={(open) => {
        onOpenChange(open)
        if (!open) resetBody()
      }}
      schema={noteRecordDialogSchema}
      size="large"
      texts={
        note
          ? {
              submit: recordDialogNoteEditTexts.submit,
              title: recordDialogNoteEditTexts.title,
            }
          : undefined
      }
      titleAncestor={titleAncestor}
      variant="badge"
    >
      <RichTextEditor
        aria-label={recordDialogNoteBody.label}
        defaultValue={body.length > 0 ? body : undefined}
        key={editorKey}
        locale={locale}
        onValueChange={setBody}
        placeholder={recordDialogNoteBody.placeholder}
      />
    </RecordDialogForm>
  )
}
