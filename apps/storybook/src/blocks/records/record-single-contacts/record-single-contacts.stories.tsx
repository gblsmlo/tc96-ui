import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleContacts1 as RecordSingleContacts1Block } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-1'
import { RecordSingleContacts2 as RecordSingleContacts2Block } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-2'
import { fn } from 'storybook/test'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { person } from './fixtures/record-single-contacts-1.ts'
import { recordSingleContacts1SchemasPtBr } from './fixtures/record-single-contacts-1-texts.ts'
import { company } from './fixtures/record-single-contacts-2.ts'
import { recordSingleContacts2SchemasPtBr } from './fixtures/record-single-contacts-2-texts.ts'

const meta = {
  component: RecordSingleContacts1Block,
  id: 'blocks-records-contacts-single',
  parameters: recordSingleParameters,
  subcomponents: { RecordSingleContacts2: RecordSingleContacts2Block },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Contacts',
} satisfies Meta<typeof RecordSingleContacts1Block>

export default meta

export const RecordSingleContacts1: StoryObj<
  typeof RecordSingleContacts1Block
> = {
  args: {
    ...recordSingleArgs,
    ...person,
    onViewChange: fn(),
    schemas: recordSingleContacts1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleContacts1',
  render: (args) => (
    <StatefulRecordSingle args={args} block={RecordSingleContacts1Block} />
  ),
}

export const RecordSingleContacts2: StoryObj<
  typeof RecordSingleContacts2Block
> = {
  args: {
    ...recordSingleArgs,
    ...company,
    onViewChange: fn(),
    schemas: recordSingleContacts2SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleContacts2',
  render: (args) => (
    <StatefulRecordSingle args={args} block={RecordSingleContacts2Block} />
  ),
}
