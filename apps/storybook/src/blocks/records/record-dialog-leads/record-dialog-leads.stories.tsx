import { RecordDialogForm } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { leadOwners, leadSchema } from './fixtures/record-dialog-leads-1.ts'

/** The dialog that creates a lead of the sales funnel. */
const meta = preview.meta({
  args: { variant: 'plain' },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For a new lead that starts on the first stage, with where it came from, its owner and the next action. */
export const RecordDialogLeads1 = meta.story({
  args: {
    defaultValues: { stage: 'new' },
    layout: 'row',
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    options: { ownerId: leadOwners },
    schema: leadSchema,
  },
  name: 'RecordDialogLeads1',
})
