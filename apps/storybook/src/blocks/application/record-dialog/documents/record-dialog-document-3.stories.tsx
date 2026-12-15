import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordDialogDocument3,
  type RecordDialogDocument3PreviewState,
  type RecordDialogDocument3Props,
} from '@tc96/blocks/application/record-dialog/record-dialog-document-3'
import { useEffect, useRef, useState } from 'react'
import { fn } from 'storybook/test'

function RecordDialogDocument3Demo(
  props: Readonly<RecordDialogDocument3Props>,
) {
  const [preview, setPreview] = useState<RecordDialogDocument3PreviewState>({
    status: 'idle',
  })
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <RecordDialogDocument3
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
    titleAncestor: 'Helena Duarte',
  },
  component: RecordDialogDocument3,
  parameters: { layout: 'padded' },
  render: (args) => <RecordDialogDocument3Demo {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Documents/RecordDialogDocument3',
} satisfies Meta<typeof RecordDialogDocument3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogDocument3',
}
