import type { Meta, StoryObj } from '@storybook/react-vite'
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
  bodyWidth: RecordDialogBodyWidth
  size: RecordDialogSize
  submitOnModEnter: boolean
  titleAncestor: string
}

const meta = {
  args: {
    bodyWidth: 'fill',
    size: 'default',
    submitOnModEnter: true,
    titleAncestor: 'Projects',
  },
  argTypes: {
    bodyWidth: { control: 'inline-radio', options: ['fill', 'readable'] },
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
  },
  component: RecordDialog,
  parameters: { docs: { story: { height: '640px', inline: false } } },
  subcomponents: {
    RecordDialogCreateMore,
    RecordDialogForm,
    RecordDialogHeadline,
  },
  title: 'Patterns/RecordDialog',
} satisfies Omit<Meta<DefaultArgs>, 'component'> & {
  component: typeof RecordDialog
}

export default meta

type Story = StoryObj<DefaultArgs>

export const Default: Story = {
  render: function Default({ titleAncestor, ...args }) {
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
          titleAncestor={titleAncestor || undefined}
        />
      </>
    )
  },
  tags: ['!dev', '!test'],
}
