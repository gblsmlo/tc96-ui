import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordDialogDocuments1 as RecordDialogDocuments1Block,
  RecordDialogDocuments2 as RecordDialogDocuments2Block,
  RecordDialogDocuments3 as RecordDialogDocuments3Block,
  type RecordDialogDocuments3PreviewState,
  type RecordDialogDocuments3Props,
} from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import { recordDialogDocumentNoteOptions } from '../fixtures/record-dialog-documents.ts'
import { useEffect, useRef, useState } from 'react'
import {
  recordDialogDocuments2Labels,
  recordDialogDocuments2Texts,
  recordDialogDocuments3Labels,
  recordDialogDocuments3Texts,
  recordDialogDocuments1Labels,
  recordDialogDocuments1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-documents'
import { recordDialogDocuments2Schema } from '@tc96/blocks/records/record-dialog-documents/record-dialog-documents-2'
import { withTexts } from '@tc96/core/texts'
import { recordDialogDocuments3Schema } from '@tc96/blocks/records/record-dialog-documents/record-dialog-documents-3'
import { recordDialogDocuments1Schema } from '@tc96/blocks/records/record-dialog-documents/record-dialog-documents-1'

const meta = {
  component: RecordDialogDocuments1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    RecordDialogDocuments2: RecordDialogDocuments2Block,
    RecordDialogDocuments3: RecordDialogDocuments3Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogDocuments1Block>

export default meta

export const RecordDialogDocuments1: StoryObj<
  typeof RecordDialogDocuments1Block
> = {
  args: {
    labels: recordDialogDocuments1Labels,
    schema: withTexts(
      recordDialogDocuments1Schema,
      recordDialogDocuments1Texts,
    ),
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    options: recordDialogDocumentNoteOptions,
    titleAncestor: 'Acme',
  },
  name: 'RecordDialogDocuments1',
}

export const RecordDialogDocuments2: StoryObj<
  typeof RecordDialogDocuments2Block
> = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    titleAncestor: 'Acme',
  },
  name: 'RecordDialogDocuments2',
  render: (args) => (
    <RecordDialogDocuments2Block
      labels={recordDialogDocuments2Labels}
      schema={withTexts(
        recordDialogDocuments2Schema,
        recordDialogDocuments2Texts,
      )}
      {...args}
    />
  ),
}

const svgDataUrl = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`

const thumbnailUrl = svgDataUrl(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><rect x="12" y="16" width="40" height="6" rx="3" fill="#fff" opacity=".9"/><rect x="12" y="28" width="28" height="4" rx="2" fill="#fff" opacity=".7"/><rect x="12" y="38" width="34" height="4" rx="2" fill="#fff" opacity=".7"/></svg>',
)

const faviconUrl = svgDataUrl(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#6366f1"/></svg>',
)

function RecordDialogDocuments3Demo(
  props: Readonly<RecordDialogDocuments3Props>,
) {
  const [preview, setPreview] = useState<RecordDialogDocuments3PreviewState>({
    status: 'idle',
  })
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <RecordDialogDocuments3Block
      labels={recordDialogDocuments3Labels}
      schema={withTexts(
        recordDialogDocuments3Schema,
        recordDialogDocuments3Texts,
      )}
      {...props}
      onUrlChange={(url) => {
        props.onUrlChange?.(url)
        clearTimeout(timer.current)
        setPreview({ status: 'loading' })
        timer.current = setTimeout(() => {
          const site = new URL(url).hostname.replace(/^www\./, '')
          setPreview({
            preview: {
              description:
                'Resumo da página que o app leu do endereço, mostrado sob o campo.',
              faviconUrl,
              imageUrl: thumbnailUrl,
              siteName: site,
              title: `Página de ${site}`,
            },
            status: 'ready',
          })
        }, 600)
      }}
      preview={preview}
    />
  )
}

export const RecordDialogDocuments3: StoryObj<
  typeof RecordDialogDocuments3Block
> = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    onUrlChange: fn(),
    open: true,
    titleAncestor: 'Acme',
  },
  name: 'RecordDialogDocuments3',
  render: (args) => <RecordDialogDocuments3Demo {...args} />,
}
