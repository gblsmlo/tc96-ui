import {
  CalendarDotsIcon,
  HashIcon,
  ShapesIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  DateProperty,
  PersonProperty,
  type PersonPropertyOption,
  type PropertyOption,
  RecordGroup,
  RecordGroupRow,
  SelectProperty,
  TagsProperty,
  TextProperty,
} from '@tc96/patterns'
import {
  createVocabularyOptions,
  defineStatusAppearance,
  enVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { ptBRPropertyLabels } from '../../properties/properties-labels.ts'

export const statusOptions: PropertyOption[] = createVocabularyOptions(
  ['progress', 'hold', 'done'],
  defineStatusAppearance({
    done: 'done',
    hold: 'todo',
    progress: 'in-progress',
  }),
  {
    done: enVocabularyLabels.status.done,
    hold: 'On hold',
    progress: 'In progress',
  },
)

const assigneeOptions: PersonPropertyOption[] = [
  { label: 'Mariana Souza', value: 'mariana' },
  { label: 'Daniel Costa', value: 'daniel' },
]

const labelOptions: PropertyOption[] = [
  { label: 'Compliance', value: 'compliance' },
  { label: 'Customer', value: 'customer' },
  { label: 'Urgent', value: 'urgent' },
]

export function PropertiesGroup({
  align = 'start',
  editable = false,
}: Readonly<{ align?: 'between' | 'start'; editable?: boolean }>) {
  const [title, setTitle] = useState<string | null>('Quarterly access review')
  const [status, setStatus] = useState<string | null>('progress')
  const [assignee, setAssignee] = useState<string | null>('mariana')
  const [labels, setLabels] = useState<readonly string[]>(['compliance'])
  const [due, setDue] = useState<string | null>('2026-10-21T12:00:00.000Z')
  const readOnly = !editable
  const look = editable ? undefined : 'plain'

  return (
    <RecordGroup title="Properties">
      <RecordGroupRow
        align={align}
        label="Title"
        leading={<HashIcon aria-hidden />}
      >
        <TextProperty
          ariaLabel="Title"
          {...(editable ? { editing: 'inline' as const } : {})}
          onCommit={setTitle}
          value={title}
          variant={look}
          labels={ptBRPropertyLabels.text}
        />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Status"
        leading={<ShapesIcon aria-hidden />}
      >
        <SelectProperty
          ariaLabel="Status"
          onValueChange={setStatus}
          options={statusOptions}
          readOnly={readOnly}
          value={status}
          variant={look}
        />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Assignee"
        leading={<UserIcon aria-hidden />}
      >
        <PersonProperty
          placeholder="Sem responsável"
          ariaLabel="Assignee"
          onValueChange={setAssignee}
          options={assigneeOptions}
          readOnly={readOnly}
          value={assignee}
          variant={look}
        />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Labels"
        leading={<TagIcon aria-hidden />}
      >
        <TagsProperty
          placeholder="Adicionar uma tag"
          ariaLabel="Labels"
          onValueChange={setLabels}
          options={labelOptions}
          readOnly={readOnly}
          value={labels}
          variant={look}
          labels={ptBRPropertyLabels.tags}
        />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Due"
        leading={<CalendarDotsIcon aria-hidden />}
      >
        <DateProperty
          ariaLabel="Due date"
          locale="en-US"
          onValueChange={setDue}
          readOnly={readOnly}
          timeZone="UTC"
          value={due}
          variant={look}
          labels={ptBRPropertyLabels.date}
        />
      </RecordGroupRow>
    </RecordGroup>
  )
}
