import { recordSingleCalendar1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-calendar'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleCalendar1 as RecordSingleCalendar1Block,
  type RecordSingleCalendar1Props,
} from '@tc96/blocks/records/record-single'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  type PageArgs,
  RecordSingleCanvas,
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  useRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { useRecordActivity } from '../shared/record-single/use-record-activity.ts'
import {
  appointment,
  appointmentActivities,
  appointmentActivitySeenAt,
} from './fixtures/record-single-calendar-1.ts'
import { recordSingleCalendar1Schemas } from '@tc96/blocks/records/record-single-calendar/record-single-calendar-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleCalendar1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-calendar'

const meta = {
  component: RecordSingleCalendar1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleCalendar1Block>

export default meta

const record = 'appointment'

function Appointment(args: Readonly<RecordSingleCalendar1Props>) {
  const page = useRecordActivity(
    record,
    useRecordSingle(args as unknown as PageArgs),
  )
  const [description, setDescription] = useState(args.description)

  return (
    <RecordSingleCanvas
      block={RecordSingleCalendar1Block}
      props={{
        ...page,
        description,
        onDescriptionChange:
          args.onDescriptionChange &&
          ((next: string | null) => {
            setDescription(next ?? undefined)
            args.onDescriptionChange?.(next)
          }),
      }}
    />
  )
}

export const RecordSingleCalendar1: StoryObj<
  typeof RecordSingleCalendar1Block
> = {
  ...recordActivityStory(record, {
    entries: appointmentActivities,
    seenAt: appointmentActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...appointment,
    labels: recordSingleCalendar1Labels,
    onDescriptionChange: fn(),
    onMoreAction: fn(),
    onTitleChange: fn(),
    schemas: withTexts(
      recordSingleCalendar1Schemas,
      recordSingleCalendar1Texts,
    ),
  },
  argTypes: { ...recordSingleArgTypes, moreActions: { control: false } },
  name: 'RecordSingleCalendar1',
  render: (args) => <Appointment {...args} />,
}
