import { useLocaleTag } from '@tc96/primitives/lib/locale'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@tc96/primitives/alert-dialog'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  richTextToHtml,
  richTextToPlainText,
} from '@tc96/core/helpers/rich-text'
import {
  EditorTitle,
  RichTextEditor,
  type RichTextValue,
  useRichTextEditor,
} from '@tc96/patterns/rich-text-editor'
import { ToastProvider, toastManager } from '@tc96/primitives/toast'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { resolveContentEditor1Labels } from './labels'
import { ContentEditor1Footer } from './content-editor-1-footer'
import { ContentEditor1Menu } from './content-editor-1-menu'
import { ContentEditor1Toolbar } from './content-editor-1-toolbar'
import type { ContentEditor1CopyFormat, ContentEditor1Props } from './types'
import { useDebouncedSave } from './use-debounced-save'
import { useReadOnly } from './use-read-only'

const emptyDocument = (): RichTextValue => [
  { children: [{ text: '' }], type: 'p' },
]

const features = { align: true, h1: true }

/**
 * A document page: title, description and a rich text editor with a bar that holds the toolbar and the document menu, a save state footer and an edit or view mode. Composes the `RichTextEditor` pattern and `EditorTitle`, with a COSS `AlertDialog` to confirm clearing. It never persists: `onSave` and `onChange` belong to the consumer.
 */
export function ContentEditor1({
  className,
  defaultReadOnly = false,
  defaultTitle = '',
  defaultValue,
  description,
  labels: labelsProp,
  locale: localeProp,
  onChange,
  onClear,
  onCopy,
  onReadOnlyChange,
  onSave,
  onTitleChange,
  readOnly: readOnlyProp,
  saveDelay = 800,
  status,
}: Readonly<ContentEditor1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = resolveContentEditor1Labels(labelsProp)
  const editor = useRichTextEditor({
    features,
    ...(defaultValue ? { defaultValue } : {}),
  })
  const [readOnly, setReadOnly] = useReadOnly(
    readOnlyProp,
    defaultReadOnly,
    onReadOnlyChange,
  )
  const [title, setTitle] = useState(defaultTitle)
  const [confirmingClear, setConfirmingClear] = useState(false)
  const save = useDebouncedSave(onSave, saveDelay)

  const handleValueChange = (value: RichTextValue) => {
    onChange?.(value)
    save.schedule(value)
  }

  const handleTitleChange = (next: string) => {
    setTitle(next)
    onTitleChange?.(next)
  }

  const handleCopy = (format: ContentEditor1CopyFormat) => {
    const value = editor.children as RichTextValue
    const content =
      format === 'html' ? richTextToHtml(value) : richTextToPlainText(value)
    onCopy?.(format, content)
    toastManager.add({
      title: format === 'html' ? labels.copy.htmlDone : labels.copy.textDone,
    })
  }

  const handleClear = () => {
    const snapshot = structuredClone(editor.children) as RichTextValue
    editor.tf.setValue(emptyDocument())
    onClear?.()
    const id = toastManager.add({
      actionProps: {
        children: labels.clear.restore,
        onClick: () => {
          editor.tf.setValue(snapshot)
          toastManager.close(id)
        },
      },
      title: labels.clear.done,
    })
  }

  return (
    <ToastProvider
      position="bottom-center"
      viewportProps={{ 'aria-label': labels.notifications }}
    >
      <div
        className={cn('flex w-full flex-col bg-background', className)}
        data-slot="content-editor-1"
      >
        <RichTextEditor
          locale={locale}
          aria-label={labels.document}
          contentLabels={labels.content}
          blockLabels={{
            blockquote: labels.quote,
            h2: labels.blocks.h2,
            h3: labels.blocks.h3,
            ol: labels.numberedList,
            ul: labels.bulletList,
          }}
          className="mx-auto flex w-full max-w-4xl flex-1 flex-col"
          contentClassName="min-h-96 flex-1 px-6 pt-2 pb-12"
          editor={editor}
          floatingToolbar={false}
          linkLabels={labels.link}
          onValueChange={handleValueChange}
          paragraphLabel={labels.blocks.paragraph}
          placeholder={labels.placeholder}
          readOnly={readOnly}
          toolbar={
            <>
              <div
                className="sticky top-0 z-10 flex items-center gap-2 bg-background px-3 py-2"
                data-slot="content-editor-1-bar"
              >
                <div className="min-w-0 flex-1">
                  {readOnly ? null : <ContentEditor1Toolbar labels={labels} />}
                </div>
                <ContentEditor1Menu
                  labels={labels}
                  onClear={() => setConfirmingClear(true)}
                  onCopy={onCopy ? handleCopy : undefined}
                  onReadOnlyChange={setReadOnly}
                  readOnly={readOnly}
                />
              </div>
              <div
                className="flex flex-col gap-1 px-6 pt-6 pb-2"
                data-slot="content-editor-1-heading"
              >
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    {readOnly ? (
                      <h1 className="font-semibold text-2xl text-foreground tracking-tight">
                        {title || labels.emptyTitle}
                      </h1>
                    ) : (
                      <EditorTitle
                        defaultValue={title}
                        emptyLabel={labels.emptyTitle}
                        label={labels.titleLabel}
                        onChange={handleTitleChange}
                      />
                    )}
                  </div>
                  {status ? <Badge variant="secondary">{status}</Badge> : null}
                </div>
                {description ? (
                  <p className="text-muted-foreground text-sm">{description}</p>
                ) : null}
              </div>
            </>
          }
        >
          <ContentEditor1Footer labels={labels} saveState={save.state} />
        </RichTextEditor>
      </div>
      <AlertDialog onOpenChange={setConfirmingClear} open={confirmingClear}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>{labels.clear.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {labels.clear.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              {labels.clear.cancel}
            </AlertDialogClose>
            <AlertDialogClose
              onClick={handleClear}
              render={<Button size="sm" variant="destructive" />}
            >
              {labels.clear.confirm}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </ToastProvider>
  )
}
