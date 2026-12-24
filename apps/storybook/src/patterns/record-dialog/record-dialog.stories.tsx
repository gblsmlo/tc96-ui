import {
  defineRecordDialog,
  RecordDialog,
  type RecordDialogBodyWidth,
  RecordDialogCreateMore,
  RecordDialogForm,
  RecordDialogHeadline,
  type RecordDialogSize,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'

const projectSchema = defineRecordDialog({
  key: 'project-headline',
  headline: {
    title: {
      label: 'Project title',
      placeholder: 'Project title',
      required: true,
    },
    description: { label: 'Description', placeholder: 'Add description...' },
  },
  properties: [],
  defaults: [],
  createMore: true,
  texts: {
    cancel: 'Cancel',
    createMore: 'Create more',
    submit: 'Create project',
    submitting: 'Creating',
    title: 'New project',
    titleRequired: 'Give the project a title.',
  },
})

interface DefaultArgs {
  bodyWidth?: RecordDialogBodyWidth
  size?: RecordDialogSize
  submitOnModEnter?: boolean
  titleAncestor?: string
}

const meta = preview.type<{ args: DefaultArgs }>().meta({
  args: { titleAncestor: 'Projects' },
  component: metaComponent<DefaultArgs>(RecordDialog),
  parameters: { docs: { story: { height: '640px', inline: false } } },
  subcomponents: {
    RecordDialogCreateMore,
    RecordDialogForm,
    RecordDialogHeadline,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordDialog',
})

export const Default = meta.story({
  render: function Default(args) {
    const [open, setOpen] = useState(true)

    return (
      <>
        <Button onClick={() => setOpen(true)} variant="outline">
          New project
        </Button>
        <RecordDialogForm
          {...args}
          onCreate={() => new Promise((resolve) => setTimeout(resolve, 1000))}
          onOpenChange={setOpen}
          open={open}
          schema={projectSchema}
        />
      </>
    )
  },
})
