import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordDialogDocuments3,
  type RecordDialogDocuments3PreviewState,
  type RecordDialogDocuments3Props,
} from '@tc96/blocks/application/record-dialog/documents/record-dialog-documents-3'
import { useEffect, useRef, useState } from 'react'
import { fn } from 'storybook/test'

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
    <RecordDialogDocuments3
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

const meta = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    onUrlChange: fn(),
    open: true,
    titleAncestor: 'Acme',
  },
  component: RecordDialogDocuments3,
  parameters: { layout: 'padded' },
  render: (args) => <RecordDialogDocuments3Demo {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Documents/RecordDialogDocuments3',
} satisfies Meta<typeof RecordDialogDocuments3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogDocuments3',
}
