import { RecordDialogForm } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  contactCompanies,
  contactRoles,
  contactSchema,
} from './fixtures/record-dialog-contacts-1.ts'

/** The dialog that creates a contact. */
const meta = preview.meta({
  args: { variant: 'plain' },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For a new contact with several phones and emails, whose company and job title can be created in the list itself. */
export const RecordDialogContacts1 = meta.story({
  args: {
    defaultValues: { stage: 'none' },
    layout: 'inline',
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    schema: contactSchema,
  },
  name: 'RecordDialogContacts1',
  render: function Render(args) {
    const [companies, setCompanies] = useState(contactCompanies)
    const [roles, setRoles] = useState(contactRoles)

    return (
      <RecordDialogForm
        {...args}
        onCreateOption={{
          company: (label: string) => {
            if (!label) return null
            setCompanies([...companies, { label, value: label }])
            return label
          },
          role: (label: string) => {
            if (!label) return null
            setRoles([...roles, { label, value: label }])
            return label
          },
        }}
        options={{ company: companies, role: roles }}
      />
    )
  },
})
