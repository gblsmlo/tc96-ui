'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { LinkIcon } from '@phosphor-icons/react'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Button } from '@tc96/primitives/button'
import { useMemo, useState } from 'react'
import { defaultRecordDialogNoteLabels } from '../../shared/record-dialog/note-labels'
import {
  type NoteRecordDialogSchema,
  noteRecordDialogSchema,
} from '../../shared/record-dialog/note-schema-ui'
import type { RecordDialogNoteProps } from '../../shared/record-dialog/note-types'
import {
  recordDialogNoteDefaults,
  recordDialogNoteValues,
} from '../../shared/record-dialog/note-values'

/** The create and edit dialog of a note: `RecordDialogForm` in its inline layout, drawn from `noteRecordDialogSchema` (`shared/note-schema-ui.ts`, the file to edit): the title, the rich text body, and the values as `badge`s side by side at the foot of the body. Status, Priority and Owner show first. With `note` it edits that note (its values and body filled in, Edit note, Save note, and a copy link button when `onCopyLink` is passed); without it, it creates one. The body is not part of the schema: `onSave` receives it as `body` next to the other values. Labels and icons come from the vocabulary; texts are English. It never saves and never fetches. */
export function RecordDialogDocuments1({
  displayLabels,
  editorLabels,
  labels,
  locale: localeProp,
  note = null,
  onCopyLink,
  onOpenChange,
  onSave,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogNoteProps>) {
  const locale = useLocaleTag(localeProp)
  const texts = { ...defaultRecordDialogNoteLabels, ...labels }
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
            aria-label={texts.copyLink}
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
      displayLabels={displayLabels}
      layout="inline"
      locale={locale}
      onCreate={(values) => onSave(recordDialogNoteValues(values, body))}
      onOpenChange={(open) => {
        onOpenChange(open)
        if (!open) resetBody()
      }}
      schema={
        (schema as NoteRecordDialogSchema | undefined) ?? noteRecordDialogSchema
      }
      size="large"
      texts={
        note
          ? {
              submit: texts.editSubmit,
              title: texts.editTitle,
            }
          : undefined
      }
      titleAncestor={titleAncestor}
      variant="plain"
    >
      <RichTextEditor
        {...editorLabels}
        aria-label={texts.bodyLabel}
        defaultValue={body.length > 0 ? body : undefined}
        key={editorKey}
        locale={locale}
        onValueChange={setBody}
        placeholder={texts.bodyPlaceholder}
      />
    </RecordDialogForm>
  )
}
