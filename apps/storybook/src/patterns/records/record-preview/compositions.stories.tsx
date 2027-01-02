import { RecordPreview, RecordPreviewView } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { recordPreviewDocs } from './record-preview-fixtures.tsx'
import { previewValue, tabsPreviewSchema } from './record-preview-schemas.ts'

const meta = preview.meta({
  args: {
    closeLabel: 'Close preview',
    description: 'Sprint 12',
    footer: <Button variant="outline">Restore</Button>,
    onOpenChange: fn(),
    open: true,
    title: 'Implement onboarding',
  },
  component: RecordPreview,
  parameters: { ...recordPreviewDocs, controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/RecordPreview/Compositions',
})

/** For a record with more groups than fit in one column, split by subject. */
export const Tabs = meta.story({
  render: function Render({ onOpenChange, ...args }) {
    const [open, setOpen] = useState(args.open)
    return (
      <RecordPreviewView
        description={args.description}
        footer={args.footer}
        onOpenChange={(next) => {
          setOpen(next)
          onOpenChange(next)
        }}
        open={open}
        schema={tabsPreviewSchema}
        title={args.title}
        value={previewValue}
      />
    )
  },
})
