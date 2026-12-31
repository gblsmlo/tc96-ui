import {
  recordDialogDocuments1Labels,
  recordDialogDocuments2Labels,
  recordDialogDocuments3Labels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-documents'
import { RecordDialogForm, RichTextEditor } from '@tc96/patterns'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { noteOwners, noteSchema } from './fixtures/record-dialog-documents-1.ts'
import { documentSchema } from './fixtures/record-dialog-documents-2.ts'
import {
  weblinkPreviewOf,
  weblinkSchema,
} from './fixtures/record-dialog-documents-3.ts'

/** The dialogs that create a note, a document page and a weblink. */
const meta = preview.meta({
  args: {
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    titleAncestor: 'Acme',
    variant: 'plain',
  },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For a note with a rich text body and its status, priority and owner under it. */
export const RecordDialogDocuments1 = meta.story({
  args: {
    bodyWidth: 'readable',
    defaultValues: { status: 'todo' },
    layout: 'inline',
    options: { responsible: noteOwners },
    schema: noteSchema,
    size: 'large',
  },
  name: 'RecordDialogDocuments1',
  render: function Render({ onOpenChange, ...args }) {
    const [editorKey, setEditorKey] = useState(0)

    return (
      <RecordDialogForm
        {...args}
        onOpenChange={(open) => {
          onOpenChange(open)
          if (!open) setEditorKey(editorKey + 1)
        }}
      >
        <RichTextEditor
          aria-label={recordDialogDocuments1Labels.bodyLabel}
          key={editorKey}
          placeholder={recordDialogDocuments1Labels.bodyPlaceholder}
        />
      </RecordDialogForm>
    )
  },
})

/** For a document page with only a title and a rich text body, which asks before it discards what was written. */
export const RecordDialogDocuments2 = meta.story({
  args: {
    bodyWidth: 'readable',
    layout: 'inline',
    schema: documentSchema,
    size: 'large',
  },
  name: 'RecordDialogDocuments2',
  render: function Render({ onOpenChange, ...args }) {
    const [editorKey, setEditorKey] = useState(0)
    const [edited, setEdited] = useState(false)

    return (
      <RecordDialogForm
        {...args}
        dirty={edited}
        onOpenChange={(open) => {
          onOpenChange(open)
          if (open) return
          setEditorKey(editorKey + 1)
          setEdited(false)
        }}
      >
        <RichTextEditor
          aria-label={recordDialogDocuments2Labels.bodyLabel}
          key={editorKey}
          onValueChange={() => setEdited(true)}
          placeholder={recordDialogDocuments2Labels.bodyPlaceholder}
        />
      </RecordDialogForm>
    )
  },
})

const siteOf = (text: string) => {
  const url = /^[a-z][a-z\d+.-]*:\/\//i.test(text) ? text : `https://${text}`
  if (!/^https?:/i.test(url) || !URL.canParse(url)) return null
  const { hostname } = new URL(url)
  return hostname.includes('.') ? hostname.replace(/^www\./, '') : null
}

/** For the address of a page to keep, with its preview under the field and a name that follows the title of the page. */
export const RecordDialogDocuments3 = meta.story({
  args: { schema: weblinkSchema, size: 'small' },
  name: 'RecordDialogDocuments3',
  render: function Render({ onCreate, onOpenChange, ...args }) {
    const [url, setUrl] = useState('')
    const [name, setName] = useState<string | null>(null)
    const [invalid, setInvalid] = useState(false)
    const site = siteOf(url.trim())
    const page = site ? weblinkPreviewOf(site) : null

    return (
      <RecordDialogForm
        {...args}
        dirty={url !== '' || Boolean(name)}
        onCreate={(values) => {
          if (page) return onCreate(values)
          setInvalid(true)
          throw new Error(recordDialogDocuments3Labels.urlInvalid)
        }}
        onOpenChange={(open) => {
          onOpenChange(open)
          if (open) return
          setUrl('')
          setName(null)
          setInvalid(false)
        }}
      >
        <Stack gap="4">
          <Field name="name">
            <FieldLabel>{recordDialogDocuments3Labels.name}</FieldLabel>
            <Input
              onChange={(event) => setName(event.target.value)}
              placeholder={site ?? recordDialogDocuments3Labels.namePlaceholder}
              value={name ?? page?.title ?? ''}
            />
          </Field>
          <Field invalid={invalid} name="url">
            <FieldLabel>{recordDialogDocuments3Labels.url}</FieldLabel>
            <Input
              inputMode="url"
              onChange={(event) => {
                setInvalid(false)
                setUrl(event.target.value)
              }}
              placeholder={recordDialogDocuments3Labels.urlPlaceholder}
              value={url}
            />
          </Field>
          {page ? (
            <Stack className="rounded-lg border p-3" direction="row" gap="3">
              <img
                alt=""
                className="size-16 shrink-0 rounded-md object-cover"
                src={page.imageUrl}
              />
              <Stack className="min-w-0 flex-1" gap="1" justify="center">
                <Text render={<p />} size="sm" truncate weight="medium">
                  {page.title}
                </Text>
                <Text
                  className="line-clamp-2"
                  foreground="muted"
                  render={<p />}
                  size="xs"
                >
                  {page.description}
                </Text>
                <Stack
                  align="center"
                  className="gap-1.5"
                  direction="row"
                  gap="0"
                >
                  <img alt="" className="size-3.5" src={page.faviconUrl} />
                  <Text foreground="muted" size="xs" truncate>
                    {page.site}
                  </Text>
                </Stack>
              </Stack>
            </Stack>
          ) : null}
        </Stack>
      </RecordDialogForm>
    )
  },
})
