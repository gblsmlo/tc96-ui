'use client'

import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { useEffect, useRef, useState } from 'react'
import { recordDialogWeblinkFields } from '../../shared/record-dialog/weblink-labels'
import {
  type WeblinkRecordDialogSchema,
  weblinkRecordDialogSchema,
} from '../../shared/record-dialog/weblink-schema-ui'
import type {
  RecordDialogWeblinkPreviewState,
  RecordDialogWeblinkProps,
} from '../../shared/record-dialog/weblink-types'
import {
  isWeblinkUrl,
  normalizeWeblinkUrl,
  weblinkNameOf,
  weblinkSiteOf,
} from '../../shared/record-dialog/weblink-url'
import { WeblinkPreview } from './weblink-preview'

const idle: RecordDialogWeblinkPreviewState = { status: 'idle' }

/** The create dialog of a weblink: `RecordDialogForm` with `weblinkRecordDialogSchema` (`shared/weblink-schema-ui.ts`), in the title and description layout of a small dialog, with the name field, the URL field and the preview under it. While the field holds a valid address it reports it through `onUrlChange` and draws `preview`; the name follows the preview title until the user types one. An invalid address keeps the dialog open with `recordDialogWeblinkFields.urlInvalid`. Texts are English. It never saves and never fetches. */
export function RecordDialogDocuments3({
  defaultUrl = '',
  labels,
  onOpenChange,
  onSave,
  onUrlChange,
  preview = idle,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogWeblinkProps>) {
  const texts = { ...recordDialogWeblinkFields, ...labels }
  const [url, setUrl] = useState(defaultUrl)
  const [name, setName] = useState('')
  const [nameTouched, setNameTouched] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const address = normalizeWeblinkUrl(url)
  const valid = isWeblinkUrl(address)
  const ready = preview.status === 'ready' ? preview.preview : null
  const shownName = nameTouched ? name : (ready?.title ?? '')
  const reportUrl = useRef(onUrlChange)
  reportUrl.current = onUrlChange

  useEffect(() => {
    if (valid) reportUrl.current?.(address)
  }, [address, valid])

  const reset = () => {
    setUrl(defaultUrl)
    setName('')
    setNameTouched(false)
    setInvalid(false)
  }

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      dirty={url !== defaultUrl || name !== ''}
      onCreate={() => {
        if (!valid) {
          setInvalid(true)
          throw new Error(texts.urlInvalid)
        }
        return onSave({
          name: weblinkNameOf(shownName, ready, address),
          url: address,
        })
      }}
      onOpenChange={(open) => {
        onOpenChange(open)
        if (!open) reset()
      }}
      schema={
        (schema as WeblinkRecordDialogSchema | undefined) ??
        weblinkRecordDialogSchema
      }
      size="small"
      titleAncestor={titleAncestor}
    >
      <div className="grid gap-4">
        <Field name="name">
          <FieldLabel>{texts.name}</FieldLabel>
          <Input
            onChange={(event) => {
              setName(event.target.value)
              setNameTouched(true)
            }}
            placeholder={valid ? weblinkSiteOf(address) : texts.namePlaceholder}
            value={shownName}
          />
        </Field>
        <Field invalid={invalid} name="url">
          <FieldLabel>{texts.url}</FieldLabel>
          <Input
            inputMode="url"
            onChange={(event) => {
              setInvalid(false)
              setUrl(event.target.value)
            }}
            placeholder={texts.urlPlaceholder}
            value={url}
          />
        </Field>
        {valid ? (
          <WeblinkPreview
            loadingLabel={texts.previewLoading}
            state={preview}
            url={address}
          />
        ) : null}
      </div>
    </RecordDialogForm>
  )
}
