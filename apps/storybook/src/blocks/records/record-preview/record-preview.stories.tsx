import { FileTextIcon } from '@phosphor-icons/react'
import { RecordPreviewCover, RecordPreviewView } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  documentPreviewSchema,
  documentThumbnail,
  recordGroupOptions,
  recordValue,
  taskPreviewSchema,
} from './fixtures/record-previews.ts'

/** The quick view of a row in a sheet at the side: the groups of the record, edited without leaving the list. */
const meta = preview.meta({
  component: RecordPreviewView,
  parameters: {
    controls: { include: ['status', 'variant'] },
    layout: 'centered',
  },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <RecordPreviewView
        {...args}
        onValueChange={(next, details) => {
          setValue(next)
          onValueChange?.(next, details)
        }}
        value={value}
      />
    )
  },
  title: 'Blocks/Records/Record Preview',
})

/** For a record that fits in one column, with its groups stacked. */
export const RecordPreview1 = meta.story({
  args: {
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: recordGroupOptions,
    onExpand: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
    open: true,
    schema: taskPreviewSchema,
    timeZone: 'America/Sao_Paulo',
    title: 'Protocolar recurso ordinário',
    value: recordValue,
  },
  name: 'RecordPreview1',
})

/** For a file, with its first page above the groups. */
export const RecordPreview3 = meta.story({
  args: {
    description: 'PDF, 12 páginas',
    groups: recordGroupOptions,
    onExpand: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
    open: true,
    schema: documentPreviewSchema,
    slots: {
      cover: (
        <RecordPreviewCover
          alt="Primeira página do contrato de honorários"
          className="aspect-[160/63] h-auto"
          fallback={
            <FileTextIcon
              aria-hidden
              className="size-10 text-muted-foreground"
            />
          }
          src={documentThumbnail}
        />
      ),
    },
    timeZone: 'America/Sao_Paulo',
    title: 'Contrato de honorários.pdf',
    value: recordValue,
  },
  name: 'RecordPreview3',
})
