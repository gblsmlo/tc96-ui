import { PaperclipIcon, TagIcon, UserPlusIcon } from '@phosphor-icons/react'
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  AssignedProperty,
  AssignedPropertyBadge,
  AttachmentProperty,
  AttachmentsProperty,
  DateProperty,
  DatePropertyBadge,
  DateRangeProperty,
  EditableText,
  EmailProperty,
  FlagProperty,
  IconLabelProperty,
  PeopleProperty,
  PersonProperty,
  PersonPropertyBadge,
  PhoneProperty,
  PropertyCollection,
  type PropertyCollectionItem,
  PropertySurface,
  ptBRPropertyLabels,
  type RecordPropertyRawValue,
  RecordPropertyValue,
  ReferenceProperty,
  ScheduleProperty,
  SelectProperty,
  TagsProperty,
  TextProperty,
} from '@tc96/patterns'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  enVocabularyLabels,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import { useEffect, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { isIcon } from '../../test-utils/is-icon'
import { metaComponent } from '../../test-utils/meta-component'
import {
  type PropertiesControls,
  propertiesControlArgs,
  propertiesControlArgTypes,
} from './properties-controls'
import { people, priorityOptions, statusOptions } from './properties-data'
import { ComposedProperties, PlainPropertyColumn } from './properties-layouts'
import {
  type AssignedControls,
  assignedControlArgs,
  assignedControlArgTypes,
} from './usage/assigned/assigned-controls.ts'
import { ComposedAssigned } from './usage/assigned/assigned-layouts.tsx'
import { AttachmentsCanvas } from './usage/attachments/attachments-canvas.tsx'
import {
  type AttachmentsControls,
  attachmentsControlArgs,
  attachmentsControlArgTypes,
} from './usage/attachments/attachments-controls.ts'
import { ComposedAttachments } from './usage/attachments/attachments-layouts.tsx'
import { DateCanvas } from './usage/date/date-canvas.tsx'
import {
  type DateControls,
  dateControlArgs,
  dateControlArgTypes,
} from './usage/date/date-controls.ts'
import { ComposedDate } from './usage/date/date-layouts.tsx'
import { DateRangeCanvas } from './usage/date-range/date-range-canvas.tsx'
import {
  type DateRangeControls,
  dateRangeControlArgs,
  dateRangeControlArgTypes,
} from './usage/date-range/date-range-controls.ts'
import { ComposedDateRange } from './usage/date-range/date-range-layouts.tsx'
import { EditableTextCanvas } from './usage/editable-text/editable-text-canvas.tsx'
import {
  type EditableTextControls,
  editableTextControlArgs,
  editableTextControlArgTypes,
} from './usage/editable-text/editable-text-controls.ts'
import { ComposedEditableText } from './usage/editable-text/editable-text-layouts.tsx'
import { EmailCanvas } from './usage/email/email-canvas.tsx'
import {
  type EmailControls,
  emailControlArgs,
  emailControlArgTypes,
} from './usage/email/email-controls.ts'
import { ComposedEmail } from './usage/email/email-layouts.tsx'
import { FlagCanvas } from './usage/flag/flag-canvas.tsx'
import {
  type FlagControls,
  flagControlArgs,
  flagControlArgTypes,
} from './usage/flag/flag-controls.ts'
import { ComposedFlag } from './usage/flag/flag-layouts.tsx'
import { IconLabelCanvas } from './usage/icon-label/icon-label-canvas.tsx'
import {
  type IconLabelControls,
  iconLabelControlArgs,
  iconLabelControlArgTypes,
} from './usage/icon-label/icon-label-controls.ts'
import { ComposedIconLabel } from './usage/icon-label/icon-label-layouts.tsx'
import { PeopleCanvas } from './usage/people/people-canvas.tsx'
import {
  type PeopleControls,
  peopleControlArgs,
  peopleControlArgTypes,
} from './usage/people/people-controls.ts'
import { ComposedPeople } from './usage/people/people-layouts.tsx'
import { PersonCanvas } from './usage/person/person-canvas.tsx'
import {
  type PersonControls,
  personControlArgs,
  personControlArgTypes,
} from './usage/person/person-controls.ts'
import { ComposedPerson } from './usage/person/person-layouts.tsx'
import { PhoneCanvas } from './usage/phone/phone-canvas.tsx'
import {
  type PhoneControls,
  phoneControlArgs,
  phoneControlArgTypes,
} from './usage/phone/phone-controls.ts'
import { ComposedPhone } from './usage/phone/phone-layouts.tsx'
import { PhoneInputCanvas } from './usage/phone-input/phone-input-canvas.tsx'
import {
  type PhoneInputControls,
  phoneInputControlArgs,
  phoneInputControlArgTypes,
} from './usage/phone-input/phone-input-controls.ts'
import { ComposedPhoneInput } from './usage/phone-input/phone-input-layouts.tsx'
import { ReferenceCanvas } from './usage/reference/reference-canvas.tsx'
import {
  type ReferenceControls,
  referenceControlArgs,
  referenceControlArgTypes,
} from './usage/reference/reference-controls.ts'
import { ComposedReference } from './usage/reference/reference-layouts.tsx'
import { ScheduleCanvas } from './usage/schedule/schedule-canvas.tsx'
import {
  type ScheduleControls,
  scheduleControlArgs,
  scheduleControlArgTypes,
} from './usage/schedule/schedule-controls.ts'
import { ComposedSchedule } from './usage/schedule/schedule-layouts.tsx'
import { SelectCanvas } from './usage/select/select-canvas.tsx'
import {
  type SelectControls,
  selectControlArgs,
  selectControlArgTypes,
} from './usage/select/select-controls.ts'
import { ComposedSelect } from './usage/select/select-layouts.tsx'
import { TagsCanvas } from './usage/tags/tags-canvas.tsx'
import {
  type TagsControls,
  tagsControlArgs,
  tagsControlArgTypes,
} from './usage/tags/tags-controls.ts'
import { ComposedTags } from './usage/tags/tags-layouts.tsx'
import { TextCanvas } from './usage/text/text-canvas.tsx'
import {
  type TextControls,
  textControlArgs,
  textControlArgTypes,
} from './usage/text/text-controls.ts'
import { ComposedText } from './usage/text/text-layouts.tsx'
import {
  propertyLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'

type StoryArgs = PropertiesControls & {
  action: (value: unknown, context: unknown) => void
  onRetry: () => void
  onSelect: () => void
  onValueChange: (value: unknown) => void
  onVisibleChange: (visible: readonly string[]) => void
}

const PadCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 items-start p-4">
    <Story />
  </div>
)

const meta = {
  args: {
    ...propertiesControlArgs,
    action: fn(),
    onRetry: fn(),
    onSelect: fn(),
    onValueChange: fn(),
    onVisibleChange: fn(),
  },
  argTypes: propertiesControlArgTypes,
  component: metaComponent(PropertyCollection),
  decorators: [PadCanvas],
  render: (args) => <ComposedProperties {...args} />,
  subcomponents: {
    AssignedProperty,
    AssignedPropertyBadge,
    AttachmentProperty,
    AttachmentsProperty,
    DateProperty,
    DatePropertyBadge,
    DateRangeProperty,
    EditableText,
    EmailProperty,
    FlagProperty,
    IconLabelProperty,
    PeopleProperty,
    PersonProperty,
    PersonPropertyBadge,
    PhoneProperty,
    PropertySurface,
    RecordPropertyValue,
    ReferenceProperty,
    ScheduleProperty,
    SelectProperty,
    TagsProperty,
    TextProperty,
  },
  title: 'Patterns/Properties',
} satisfies Meta<StoryArgs>

export default meta

type Story = StoryObj<StoryArgs>
type UsageStory = StoryObj

export const Default: Story = {
  parameters: { docs: { source: { inlineLimit: 400 } } },
  render: function DefaultProperties() {
    const [status, setStatus] = useState<string | null>('in-progress')
    const [priority, setPriority] = useState<string | null>('high')
    const [assignee, setAssignee] = useState<string | null>('person-2')
    const [dueDate, setDueDate] = useState<string | null>(
      '2026-06-19T12:00:00.000Z',
    )
    const [tags, setTags] = useState<readonly string[]>(['documents'])

    return (
      <PropertyCollection
        ariaLabel="Task properties"
        items={[
          {
            defaultVisible: true,
            icon: propertyIcons.status,
            id: 'status',
            label: propertyLabels.status,
            render: () => (
              <SelectProperty
                ariaLabel="Status"
                onValueChange={setStatus}
                options={statusOptions}
                placeholder="Set status"
                value={status}
                variant="badge"
              />
            ),
          },
          {
            defaultVisible: true,
            icon: propertyIcons.priority,
            id: 'priority',
            label: enVocabularyLabels.property.priority,
            render: () => (
              <SelectProperty
                ariaLabel="Priority"
                onValueChange={setPriority}
                options={priorityOptions}
                placeholder="Set priority"
                value={priority}
                variant="badge"
              />
            ),
          },
          {
            defaultVisible: true,
            icon: propertyIcons.person,
            id: 'assignee',
            label: 'Assignee',
            render: () => (
              <PersonProperty
                ariaLabel="Assignee"
                onValueChange={setAssignee}
                options={people}
                placeholder="Set assignee"
                value={assignee}
                variant="badge"
              />
            ),
          },
          {
            defaultVisible: true,
            icon: propertyIcons.date,
            id: 'dueDate',
            label: enVocabularyLabels.property.dueDate,
            render: () => (
              <DateProperty
                ariaLabel="Due date"
                labels={ptBRPropertyLabels.date}
                locale="en-US"
                onValueChange={setDueDate}
                timeZone="UTC"
                value={dueDate}
                variant="badge"
              />
            ),
          },
          {
            icon: propertyIcons.tags,
            id: 'tags',
            label: propertyLabels.tags,
            render: () => (
              <TagsProperty
                ariaLabel="Tags"
                labels={ptBRPropertyLabels.tags}
                onValueChange={setTags}
                options={[
                  { label: 'Documents', value: 'documents' },
                  { label: 'Follow-up', value: 'return' },
                ]}
                placeholder="Add tag"
                value={tags}
                variant="badge"
              />
            ),
          },
        ]}
        labels={ptBRPropertyLabels.collection}
      />
    )
  },
}

export const Plain: Story = {
  args: { variant: 'plain' },
}

export const Empty: Story = {
  args: { empty: true },
}

export const AssignedUsage: UsageStory = {
  args: assignedControlArgs,
  argTypes: assignedControlArgTypes,
  name: 'Assigned',
  render: (args) => <ComposedAssigned {...(args as AssignedControls)} />,
}

export const AttachmentsUsage: UsageStory = {
  args: attachmentsControlArgs,
  argTypes: attachmentsControlArgTypes,
  decorators: [AttachmentsCanvas],
  name: 'Attachments',
  render: (args) => <ComposedAttachments {...(args as AttachmentsControls)} />,
}

export const DateUsage: UsageStory = {
  args: dateControlArgs,
  argTypes: dateControlArgTypes,
  decorators: [DateCanvas],
  name: 'Date',
  render: (args) => <ComposedDate {...(args as DateControls)} />,
}

export const DateRangeUsage: UsageStory = {
  args: dateRangeControlArgs,
  argTypes: dateRangeControlArgTypes,
  decorators: [DateRangeCanvas],
  name: 'DateRange',
  render: (args) => <ComposedDateRange {...(args as DateRangeControls)} />,
}

export const EditableTextUsage: UsageStory = {
  args: editableTextControlArgs,
  argTypes: editableTextControlArgTypes,
  decorators: [EditableTextCanvas],
  name: 'EditableText',
  render: (args) => (
    <ComposedEditableText {...(args as EditableTextControls)} />
  ),
}

export const EmailUsage: UsageStory = {
  args: emailControlArgs,
  argTypes: emailControlArgTypes,
  decorators: [EmailCanvas],
  name: 'Email',
  render: (args) => <ComposedEmail {...(args as EmailControls)} />,
}

export const FlagUsage: UsageStory = {
  args: flagControlArgs,
  argTypes: flagControlArgTypes,
  decorators: [FlagCanvas],
  name: 'Flag',
  render: (args) => <ComposedFlag {...(args as FlagControls)} />,
}

export const IconLabelUsage: UsageStory = {
  args: iconLabelControlArgs,
  argTypes: iconLabelControlArgTypes,
  decorators: [IconLabelCanvas],
  name: 'IconLabel',
  render: (args) => <ComposedIconLabel {...(args as IconLabelControls)} />,
}

export const PeopleUsage: UsageStory = {
  args: peopleControlArgs,
  argTypes: peopleControlArgTypes,
  decorators: [PeopleCanvas],
  name: 'People',
  render: (args) => <ComposedPeople {...(args as PeopleControls)} />,
}

export const PersonUsage: UsageStory = {
  args: personControlArgs,
  argTypes: personControlArgTypes,
  decorators: [PersonCanvas],
  name: 'Person',
  render: (args) => <ComposedPerson {...(args as PersonControls)} />,
}

export const PhoneUsage: UsageStory = {
  args: phoneControlArgs,
  argTypes: phoneControlArgTypes,
  decorators: [PhoneCanvas],
  name: 'Phone',
  render: (args) => <ComposedPhone {...(args as PhoneControls)} />,
}

export const PhoneInputUsage: UsageStory = {
  args: phoneInputControlArgs,
  argTypes: phoneInputControlArgTypes,
  decorators: [PhoneInputCanvas],
  name: 'PhoneInput',
  render: (args) => <ComposedPhoneInput {...(args as PhoneInputControls)} />,
}

export const ReferenceUsage: UsageStory = {
  args: referenceControlArgs,
  argTypes: referenceControlArgTypes,
  decorators: [ReferenceCanvas],
  name: 'Reference',
  render: (args) => <ComposedReference {...(args as ReferenceControls)} />,
}

export const ScheduleUsage: UsageStory = {
  args: scheduleControlArgs,
  argTypes: scheduleControlArgTypes,
  decorators: [ScheduleCanvas],
  name: 'Schedule',
  render: (args) => <ComposedSchedule {...(args as ScheduleControls)} />,
}

export const SelectUsage: UsageStory = {
  args: selectControlArgs,
  argTypes: selectControlArgTypes,
  decorators: [SelectCanvas],
  name: 'Select',
  render: (args) => <ComposedSelect {...(args as SelectControls)} />,
}

export const TagsUsage: UsageStory = {
  args: tagsControlArgs,
  argTypes: tagsControlArgTypes,
  decorators: [TagsCanvas],
  name: 'Tags',
  render: (args) => <ComposedTags {...(args as TagsControls)} />,
}

export const TextUsage: UsageStory = {
  args: textControlArgs,
  argTypes: textControlArgTypes,
  decorators: [TextCanvas],
  name: 'Text',
  render: (args) => <ComposedText {...(args as TextControls)} />,
}

const recordSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: statusLabels.todo,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: statusLabels.done,
          value: 'done',
        },
      ],
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    { icon: 'tags', id: 'tags', kind: 'tags', label: propertyLabels.tags },
    {
      icon: 'date',
      id: 'dueDate',
      kind: 'date',
      label: propertyLabels.dueDate,
    },
    {
      id: 'code',
      kind: 'text',
      label: 'Código',
      readOnly: true,
    },
  ],
})

const recordOptions = {
  owner: people,
  tags: [
    { label: 'Cliente', value: 'client' },
    { label: 'Interno', value: 'internal' },
  ],
}

const recordValues: Readonly<Record<string, RecordPropertyRawValue>> = {
  code: 'TC-104',
  dueDate: '2026-06-19T12:00:00.000Z',
  owner: people[0]?.value ?? null,
  status: 'todo',
  tags: ['client'],
}

function RecordPropertyValueColumn({
  onValueChange,
}: Readonly<{
  onValueChange?: (id: string, value: RecordPropertyRawValue) => void
}>) {
  const [values, setValues] = useState(recordValues)
  return (
    <div className="flex w-80 flex-col items-start gap-2">
      {recordSchema.properties.map((property) => (
        <RecordPropertyValue
          key={property.id}
          locale="pt-BR"
          onValueChange={(next) => {
            setValues((current) => ({ ...current, [property.id]: next }))
            onValueChange?.(property.id, next)
          }}
          options={
            property.id === 'owner' || property.id === 'tags'
              ? recordOptions[property.id]
              : undefined
          }
          property={property}
          value={values[property.id] ?? null}
          variant="badge"
        />
      ))}
    </div>
  )
}

export const RecordPropertyValueUsage: UsageStory = {
  name: 'Record Property Value',
  render: () => <RecordPropertyValueColumn />,
}

type RecordPropertyValueStory = StoryObj<{
  onValueChange: (id: string, value: RecordPropertyRawValue) => void
}>

export const RecordPropertyValueEmitsItsValue: RecordPropertyValueStory = {
  args: { onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('combobox', { name: /Status/ }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: statusLabels.done }),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith('status', 'done')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(
      within(canvasElement).getByRole('combobox', { name: /Status/ }),
    ).toHaveTextContent(statusLabels.done)
  },
  render: (args) => (
    <RecordPropertyValueColumn onValueChange={args.onValueChange} />
  ),
  tags: ['!dev', '!autodocs'],
}

export const RecordPropertyValueReadOnlyProperty: UsageStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('TC-104')).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /Código/ })).toBeNull()
  },
  render: () => <RecordPropertyValueColumn />,
  tags: ['!dev', '!autodocs'],
}

const ignore = () => undefined

const collectionItems: readonly PropertyCollectionItem[] = [
  {
    defaultVisible: true,
    id: 'status',
    label: 'Status',
    render: () => <span>Em progresso</span>,
  },
  {
    defaultVisible: true,
    id: 'assignee',
    label: 'Responsável',
    render: () => <span>Definir responsável</span>,
  },
  {
    id: 'tags',
    label: 'Etiquetas',
    render: () => <span>Adicionar etiqueta</span>,
  },
]

const openCollectionMenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', {
      name: 'Ajustar propriedades',
    }),
  )
  return within(await screen.findByRole('menu'))
}

const closeCollectionMenu = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const CollectionShowsDefaultVisibleItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Propriedades da Task',
    })

    await expect(group.textContent).toContain('Em progresso')
    await expect(group.textContent).toContain('Definir responsável')
    await expect(group.textContent).not.toContain('Adicionar etiqueta')
  },
}

export const CollectionContainerDefaultVisibleWins: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      defaultVisible={['tags']}
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Em progresso')).toBeNull()
    await expect(canvas.getByText('Adicionar etiqueta')).toBeVisible()
  },
}

export const CollectionWithoutDefaultsStartsEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades"
      items={collectionItems.map(({ defaultVisible: _, ...item }) => item)}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Propriedades',
    })

    await expect(group.textContent).toBe('')

    const menu = await openCollectionMenu(canvasElement)
    await expect(
      menu
        .getAllByRole('menuitemcheckbox')
        .map((option) => option.getAttribute('aria-checked')),
    ).toEqual(['false', 'false', 'false'])
    await closeCollectionMenu()
  },
}

export const CollectionReadOnlyHidesTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      readOnly
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('Em progresso')).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: 'Ajustar propriedades' }),
    ).toBeNull()
  },
}

export const Loading: Story = {
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
      loading
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const loading = canvas.getByRole('status', {
      name: 'Carregando propriedades…',
    })

    await expect(
      canvas.getByRole('group', { name: 'Propriedades da Task' }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(loading).toHaveAttribute('aria-busy', 'true')
    await expect(
      loading.querySelectorAll('[data-slot="skeleton"]'),
    ).toHaveLength(2)
    await expect(canvas.queryByText('Em progresso')).toBeNull()
    await expect(
      canvas.queryByRole('button', { name: 'Ajustar propriedades' }),
    ).toBeNull()
  },
}

export const ErrorRetry: Story = {
  render: (args) => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      error
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
      onRetry={args.onRetry}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Não foi possível carregar as propriedades.',
    )
    await expect(canvas.queryByText('Em progresso')).toBeNull()
    await expect(
      canvas.queryByRole('button', { name: 'Ajustar propriedades' }),
    ).toBeNull()

    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar novamente' }),
    )
    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
}

export const ErrorWithoutRetry: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      error
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('alert')).toBeVisible()
    await expect(canvas.queryByRole('button')).toBeNull()
  },
}

export const LoadingOverError: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      error
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
      loading
      onRetry={args.onRetry}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('status', { name: 'Carregando propriedades…' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('alert')).toBeNull()
    await expect(
      canvas.queryByRole('button', { name: 'Tentar novamente' }),
    ).toBeNull()
  },
}

export const CollectionMenuListsCatalogWithVisibleChecked: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openCollectionMenu(canvasElement)
    const options = menu.getAllByRole('menuitemcheckbox')

    await expect(options.map((option) => option.textContent)).toEqual([
      'Status',
      'Responsável',
      'Etiquetas',
    ])
    await expect(
      options.map((option) => option.getAttribute('aria-checked')),
    ).toEqual(['true', 'true', 'false'])
    await closeCollectionMenu()
  },
}

export const CollectionMenuOpensByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onVisibleChange }) => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      onVisibleChange={onVisibleChange}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Ajustar propriedades',
    })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    const menu = within(await screen.findByRole('menu'))
    await waitFor(() =>
      expect(
        menu.getByRole('menuitemcheckbox', { name: 'Status' }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')

    await expect(args.onVisibleChange).toHaveBeenLastCalledWith([
      'status',
      'assignee',
      'tags',
    ])
    await closeCollectionMenu()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const CollectionToggleReportsCatalogOrder: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onVisibleChange }) => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      onVisibleChange={onVisibleChange}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const menu = await openCollectionMenu(canvasElement)

    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Etiquetas' }),
    )

    await expect(args.onVisibleChange).toHaveBeenCalledTimes(1)
    await expect(args.onVisibleChange).toHaveBeenLastCalledWith([
      'status',
      'assignee',
      'tags',
    ])
    await expect(canvas.getByText('Adicionar etiqueta')).toBeVisible()

    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Status' }),
    )

    await expect(args.onVisibleChange).toHaveBeenLastCalledWith([
      'assignee',
      'tags',
    ])
    await expect(canvas.queryByText('Em progresso')).toBeNull()
    await closeCollectionMenu()
  },
}

export const CollectionControlledVisibilityOnlyReports: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onVisibleChange }) => (
    <PropertyCollection
      ariaLabel="Propriedades da Task"
      items={collectionItems}
      onVisibleChange={onVisibleChange}
      visible={['tags']}
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('Adicionar etiqueta')).toBeVisible()
    await expect(canvas.queryByText('Em progresso')).toBeNull()

    const menu = await openCollectionMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Status' }),
    )

    await expect(args.onVisibleChange).toHaveBeenCalledOnce()
    await expect(args.onVisibleChange).toHaveBeenLastCalledWith([
      'status',
      'tags',
    ])
    await expect(canvas.queryByText('Em progresso')).toBeNull()
    await closeCollectionMenu()
  },
}

const TRANSPARENT = 'rgba(0, 0, 0, 0)'
const HOVER = /(?<!\\):hover/g

const resolveBackground = (canvasElement: HTMLElement, value: string) => {
  const probe = document.createElement('span')
  probe.style.backgroundColor = value
  canvasElement.append(probe)
  const color = getComputedStyle(probe).backgroundColor
  probe.remove()
  return color
}

const secondaryBackground = (canvasElement: HTMLElement) =>
  resolveBackground(canvasElement, 'var(--secondary)')

const resolveColor = (canvasElement: HTMLElement, value: string) => {
  const probe = document.createElement('span')
  probe.style.color = value
  canvasElement.append(probe)
  const { color } = getComputedStyle(probe)
  probe.remove()
  return color
}

const backgroundOf = (element: HTMLElement) =>
  getComputedStyle(element).backgroundColor

const matchesWithoutHover = (element: HTMLElement, selector: string) => {
  try {
    return element.matches(selector.replace(HOVER, ''))
  } catch {
    return false
  }
}

const rulesOf = (sheet: CSSStyleSheet): CSSRule[] => {
  try {
    return Array.from(sheet.cssRules)
  } catch {
    return []
  }
}

const hoverStylesOf = (element: HTMLElement) => {
  const styles: CSSStyleDeclaration[] = []
  const visit = (rules: readonly CSSRule[]) => {
    for (const rule of rules) {
      if (
        rule instanceof CSSStyleRule &&
        new RegExp(HOVER.source).test(rule.selectorText) &&
        matchesWithoutHover(element, rule.selectorText)
      ) {
        styles.push(rule.style)
      }
      if ('cssRules' in rule) {
        visit(Array.from((rule as CSSGroupingRule).cssRules))
      }
    }
  }
  for (const sheet of Array.from(document.styleSheets)) visit(rulesOf(sheet))
  return styles
}

const hoverBackgroundOf = (
  canvasElement: HTMLElement,
  element: HTMLElement,
) => {
  const declared = hoverStylesOf(element)
    .map((style) => style.getPropertyValue('background-color'))
    .filter(Boolean)
    .at(-1)
  return declared ? resolveBackground(canvasElement, declared) : null
}

const hoverPropertiesOf = (element: HTMLElement) =>
  new Set(hoverStylesOf(element).flatMap((style) => Array.from(style)))

const columnSurfaces = (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement)
  return {
    interactive: canvas.getByRole('combobox', { name: 'Status: In progress' }),
    readOnly: canvas.getByRole('img', { name: 'Priority: High' }),
  }
}

const rowOfValue = (canvasElement: HTMLElement, row: string) => {
  const found = canvasElement.querySelector<HTMLElement>(`[data-row="${row}"]`)
  if (!found) throw new Error(`No [data-row="${row}"] rendered.`)
  return found
}

const contentLeft = (surface: HTMLElement) =>
  surface.firstElementChild?.getBoundingClientRect().left

const colorWithPrimary = (canvasElement: HTMLElement, element: HTMLElement) => {
  element.style.transition = 'none'
  canvasElement.style.setProperty('--primary', 'rgb(255, 0, 0)')

  const { color } = getComputedStyle(element)

  canvasElement.style.removeProperty('--primary')
  element.style.removeProperty('transition')

  return color
}

const formationSurfaces = (canvasElement: HTMLElement) => {
  const group = within(
    within(canvasElement).getByRole('group', { name: 'Task properties' }),
  )
  return {
    displays: [
      group.getByRole('combobox', { name: /^Status/ }),
      group.getByRole('combobox', { name: /^Priority/ }),
      group.getByRole('combobox', { name: /^Assignee/ }),
      group.getByRole('button', { name: /^Due date/ }),
    ],
    trigger: group.getByRole('button', { name: 'Ajustar propriedades' }),
  }
}

export const ReadOnlyRemovesTheTriggerAndKeepsDisplaysEditable: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedProperties {...propertiesControlArgs} readOnly />,
  play: async ({ canvasElement }) => {
    const group = within(
      within(canvasElement).getByRole('group', { name: 'Task properties' }),
    )

    await expect(
      group.queryByRole('button', { name: 'Ajustar propriedades' }),
    ).toBeNull()

    await userEvent.click(
      group.getByRole('combobox', { name: 'Status: In progress' }),
    )
    await expect(await screen.findByRole('listbox')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

export const PlainVariantDrawsNoFillAndTheTriggerStaysBadge: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedProperties {...propertiesControlArgs} variant="plain" />
  ),
  play: async ({ canvasElement }) => {
    const { displays, trigger } = formationSurfaces(canvasElement)

    for (const surface of displays) {
      await expect(surface).toHaveAttribute('data-variant', 'plain')
      await expect(backgroundOf(surface)).toBe(TRANSPARENT)
    }
    await expect(trigger).toHaveAttribute('data-variant', 'badge')
    await expect(backgroundOf(trigger)).not.toBe(TRANSPARENT)
  },
}

export const EmptyValuesMarkEverySurfaceEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedProperties {...propertiesControlArgs} empty />,
  play: async ({ canvasElement }) => {
    const { displays, trigger } = formationSurfaces(canvasElement)

    for (const surface of displays) {
      await expect(surface).toHaveAttribute('data-empty', 'true')
    }
    await expect(trigger).not.toHaveAttribute('data-empty')
  },
}

export const EmptyTextUsesForeground: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedProperties {...propertiesControlArgs} empty />,
  play: async ({ canvasElement }) => {
    const { displays } = formationSurfaces(canvasElement)
    const foreground = resolveColor(canvasElement, 'var(--foreground)')

    for (const surface of displays) {
      await expect(surface).toHaveAttribute('data-variant', 'badge')
      await expect(getComputedStyle(surface).color).toBe(foreground)
    }
  },
}

export const SurfaceValueUsesPrimaryAndPlaceholderUsesForeground: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const { interactive } = columnSurfaces(canvasElement)
    const placeholder = within(canvasElement).getByRole('button', {
      name: 'Due date: Set due date',
    })

    await expect(colorWithPrimary(canvasElement, interactive)).toBe(
      'rgb(255, 0, 0)',
    )
    await expect(colorWithPrimary(canvasElement, placeholder)).not.toBe(
      'rgb(255, 0, 0)',
    )
  },
}

export const SurfacePlainHoverShowsSecondary: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const secondary = secondaryBackground(canvasElement)
    const { interactive } = columnSurfaces(canvasElement)

    await expect(secondary).not.toBe(TRANSPARENT)
    await expect(backgroundOf(interactive)).toBe(TRANSPARENT)
    await expect(hoverBackgroundOf(canvasElement, interactive)).toBe(secondary)
  },
}

export const SurfacePlainMutedTriggerShowsSecondaryOnHover: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const secondary = secondaryBackground(canvasElement)
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Due date: Set due date',
    })

    await expect(trigger.dataset.empty).toBe('true')
    await expect(backgroundOf(trigger)).toBe(TRANSPARENT)
    await expect(hoverBackgroundOf(canvasElement, trigger)).toBe(secondary)
  },
}

export const SurfacePlainKeyboardFocusShowsSecondary: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const secondary = secondaryBackground(canvasElement)
    const { interactive } = columnSurfaces(canvasElement)

    await expect(secondary).not.toBe(TRANSPARENT)
    await userEvent.tab()

    await expect(interactive).toHaveFocus()
    await waitFor(() => expect(backgroundOf(interactive)).toBe(secondary))
  },
}

export const SurfacePlainOpenPopupKeepsSecondary: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const secondary = secondaryBackground(canvasElement)
    const { interactive } = columnSurfaces(canvasElement)

    await expect(secondary).not.toBe(TRANSPARENT)
    await userEvent.click(interactive)
    await screen.findByRole('listbox')

    await waitFor(() => expect(interactive).toHaveAttribute('data-popup-open'))
    await userEvent.unhover(interactive)
    await waitFor(() =>
      expect(interactive.matches(':hover, :focus-visible')).toBe(false),
    )
    await waitFor(() => expect(backgroundOf(interactive)).toBe(secondary))

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

export const SurfacePlainReadOnlyHasNoBackground: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const { readOnly } = columnSurfaces(canvasElement)

    await expect(backgroundOf(readOnly)).toBe(TRANSPARENT)
    await expect(hoverBackgroundOf(canvasElement, readOnly)).toBeNull()
    await expect(readOnly.tabIndex).toBe(-1)
  },
}

export const SurfacePlainTextKeepsItsX: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const { interactive, readOnly } = columnSurfaces(canvasElement)
    const restingX = contentLeft(readOnly)

    await expect(restingX).toBeDefined()
    await expect(contentLeft(interactive)).toBe(restingX)
    await expect([...hoverPropertiesOf(interactive)].sort()).toEqual([
      'background-color',
      'color',
    ])
  },
}

export const SurfacePlainRowHeightHolds: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlainPropertyColumn />,
  play: async ({ canvasElement }) => {
    const { interactive } = columnSurfaces(canvasElement)
    const interactiveRow = rowOfValue(canvasElement, 'status')
    const readOnlyRow = rowOfValue(canvasElement, 'priority')
    const restingHeight = interactiveRow.getBoundingClientRect().height

    await expect(interactive.getBoundingClientRect().height).toBe(24)
    await expect(restingHeight).toBe(readOnlyRow.getBoundingClientRect().height)

    await userEvent.click(interactive)
    await screen.findByRole('listbox')

    await expect(interactiveRow.getBoundingClientRect().height).toBe(
      restingHeight,
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

const tagOptions = [
  { label: 'Documentos', value: 'documents' },
  { label: 'Retorno', value: 'return' },
] as const

const rowOf = (
  canvasElement: HTMLElement,
  slot: string,
): HTMLFieldSetElement => {
  const found = canvasElement.querySelector<HTMLFieldSetElement>(
    `fieldset[data-slot="${slot}"]`,
  )
  if (!found) throw new Error(`No fieldset[data-slot="${slot}"] rendered.`)
  return found
}

export const RowNamesFieldsetWithSlotAndVariant: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      ariaLabel="Tags"
      options={tagOptions}
      readOnly
      value={['documents', 'return']}
      variant="plain"
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    const fieldset = rowOf(canvasElement, 'tags-property')

    await expect(fieldset.getAttribute('aria-label')).toBe('Tags')
    await expect(fieldset.dataset.slot).toBe('tags-property')
    await expect(fieldset.dataset.variant).toBe('plain')
    await expect(fieldset.textContent).toBe('DocumentosRetorno')
  },
}

export const RowResetsChromeAndKeepsLayout: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      ariaLabel="Tags"
      options={tagOptions}
      readOnly
      value={['documents']}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    const fieldset = rowOf(canvasElement, 'tags-property')
    const style = getComputedStyle(fieldset)

    for (const token of [
      'm-0',
      'min-w-0',
      'border-0',
      'p-0',
      'flex',
      'gap-1',
    ]) {
      await expect(fieldset.classList.contains(token)).toBe(true)
    }
    await expect(style.margin).toBe('0px')
    await expect(style.minWidth).toBe('0px')
    await expect(style.borderWidth).toBe('0px')
    await expect(style.padding).toBe('0px')
    await expect(style.display).toBe('flex')
    await expect(style.columnGap).toBe('4px')
  },
}

export const RowCallerOverridesReset: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      ariaLabel="Tags"
      className="min-w-fit"
      options={tagOptions}
      readOnly
      value={['documents']}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    const fieldset = rowOf(canvasElement, 'tags-property')

    await expect(fieldset.classList.contains('min-w-fit')).toBe(true)
    await expect(fieldset.classList.contains('min-w-0')).toBe(false)
    await expect(getComputedStyle(fieldset).minWidth).toBe('fit-content')
  },
}

export const RowOmitsVariantAndLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PropertyCollection
      items={[
        {
          defaultVisible: true,
          id: 'status',
          label: 'Status',
          render: () => <span>Em progresso</span>,
        },
      ]}
      readOnly
      labels={ptBRPropertyLabels.collection}
    />
  ),
  play: async ({ canvasElement }) => {
    const fieldset = rowOf(canvasElement, 'property-collection')

    await expect(fieldset.hasAttribute('data-variant')).toBe(false)
    await expect(fieldset.hasAttribute('aria-label')).toBe(false)
  },
}

export const RowPassesDataAttributes: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-2">
      <TagsProperty
        placeholder="Adicionar uma tag"
        display="count"
        options={tagOptions}
        readOnly
        value={['documents']}
        labels={ptBRPropertyLabels.tags}
      />
      <EmailProperty
        ariaLabel="E-mails"
        placeholder="Sem e-mail"
        editing="inline"
        onValueChange={ignore}
        value={['ana@example.com']}
        labels={ptBRPropertyLabels.email}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(rowOf(canvasElement, 'tags-property').dataset.display).toBe(
      'count',
    )
    await expect(rowOf(canvasElement, 'email-property').dataset.editing).toBe(
      'inline',
    )
  },
}

const glyphSize = (glyph: SVGElement | null | undefined) => {
  const box = glyph?.getBoundingClientRect()
  return { height: box?.height, width: box?.width }
}

export const AddTriggerEmptyShowsPlaceholderAndNamesAction: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar e-mail',
    })

    await expect(trigger.textContent).toBe('Sem e-mail')
    await expect(trigger.getAttribute('data-empty')).toBe('true')
    await expect(trigger.querySelector('svg')).not.toBeNull()
  },
}

export const AddTriggerEmptyUsesForegroundTextAndGap: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar e-mail',
    })
    const style = getComputedStyle(trigger)

    await expect(style.color).toBe(
      resolveColor(canvasElement, 'var(--foreground)'),
    )
    await expect(style.columnGap).toBe('6px')
  },
}

export const AddTriggerEmptyGlyphMatchesEmptyChips: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const glyph = within(canvasElement)
      .getByRole('button', { name: 'Adicionar e-mail' })
      .querySelector('svg')

    await expect(glyph?.classList.contains('size-4')).toBe(true)
    await expect(glyph?.classList.contains('size-3.5')).toBe(false)
    await expect(glyphSize(glyph)).toEqual({ height: 16, width: 16 })
  },
}

export const AddTriggerWithValueCollapsesToSign: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={['ana@example.com']}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar e-mail',
    })

    await expect(trigger.textContent).toBe('')
    await expect(trigger.getAttribute('data-empty')).toBeNull()
    await expect(trigger.querySelectorAll('svg')).toHaveLength(1)
    await expect(glyphSize(trigger.querySelector('svg'))).toEqual({
      height: 16,
      width: 16,
    })
  },
}

export const AddTriggerMutedCanBeOverridden: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <AttachmentsProperty
      action={{ icon: PaperclipIcon, label: 'Anexar', onSelect: ignore }}
      ariaLabel="Anexos"
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement)
        .getByRole('button', { name: 'Anexar' })
        .getAttribute('data-empty'),
    ).toBeNull()
  },
}

export const AddTriggerForwardsTriggerProps: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar e-mail',
    })

    await expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    await expect(trigger.getAttribute('aria-expanded')).toBe('false')

    await userEvent.click(trigger)

    const dialog = await screen.findByRole('dialog', {
      name: 'Adicionar e-mail',
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(trigger.getAttribute('aria-expanded')).toBe('true')

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const AddTriggerRunsOnClickUnlessDisabled: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSelect }) => (
    <div className="flex flex-col gap-2">
      <AttachmentsProperty
        action={{ icon: PaperclipIcon, label: 'Anexar arquivo', onSelect }}
        ariaLabel="Anexos"
      />
      <AttachmentsProperty
        action={{
          disabled: true,
          icon: PaperclipIcon,
          label: 'Anexar link',
          onSelect,
        }}
        ariaLabel="Links"
      />
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Anexar arquivo' }),
    )
    await expect(args.onSelect).toHaveBeenCalledTimes(1)

    const disabled = canvas.getByRole('button', { name: 'Anexar link' })
    await expect(disabled).toBeDisabled()
    await userEvent.click(disabled, { pointerEventsCheck: 0 })
    await expect(args.onSelect).toHaveBeenCalledTimes(1)
  },
}

const DATE = '2026-06-19T12:00:00.000Z'
const RANGE = {
  from: new Date(2026, 5, 19),
  to: new Date(2026, 5, 23),
}

const openCalendar = async (
  canvasElement: HTMLElement,
  name: string | RegExp,
) => {
  const trigger = within(canvasElement).getByRole('button', { name })
  await userEvent.click(trigger)
  await screen.findByRole('dialog')
  return trigger
}

const closeDialog = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

const positionerAlign = (slot: string) =>
  document.querySelector<HTMLElement>(`[data-slot="${slot}"]`)?.dataset.align

export const CalendarPopoverNamesTriggerAfterPropertyAndLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DateProperty
      ariaLabel="Prazo"
      onValueChange={ignore}
      timeZone="UTC"
      value={DATE}
      labels={ptBRPropertyLabels.date}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Prazo: Jun 19',
    })
    const icon = trigger.querySelector('svg')

    await expect(trigger.textContent).toBe('Jun 19')
    await expect(icon?.classList.contains('size-4')).toBe(true)
    await expect(icon?.getBoundingClientRect().width).toBe(16)
    await expect(trigger.querySelector('.truncate')?.textContent).toBe('Jun 19')
    await expect(trigger.hasAttribute('data-empty')).toBe(false)
  },
}

export const CalendarPopoverAbsentValueIsMuted: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DateProperty
      ariaLabel="Prazo"
      onValueChange={ignore}
      value={null}
      labels={ptBRPropertyLabels.date}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Prazo: Sem data' })
        .dataset.empty,
    ).toBe('true')
  },
}

export const CalendarPopoverOpensNamedDialog: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DateProperty
      ariaLabel="Prazo"
      onValueChange={ignore}
      timeZone="UTC"
      value={DATE}
      labels={ptBRPropertyLabels.date}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = await openCalendar(canvasElement, 'Prazo: Jun 19')
    const dialog = screen.getByRole('dialog', { name: 'Prazo' })

    await waitFor(() => expect(within(dialog).getByRole('grid')).toBeVisible())
    await expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    await expect(trigger.getAttribute('aria-expanded')).toBe('true')
    await closeDialog()
  },
}

export const CalendarPopoverClearFooterOnlyWithClearAction: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <div className="flex gap-2">
      <DateProperty
        allowClear={false}
        ariaLabel="Início"
        onValueChange={onValueChange}
        timeZone="UTC"
        value={DATE}
        labels={ptBRPropertyLabels.date}
      />
      <DateProperty
        ariaLabel="Prazo"
        onValueChange={onValueChange}
        timeZone="UTC"
        value={DATE}
        labels={ptBRPropertyLabels.date}
      />
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    await openCalendar(canvasElement, 'Início: Jun 19')
    await expect(
      screen.queryByRole('button', { name: 'Limpar data' }),
    ).toBeNull()
    await closeDialog()

    await openCalendar(canvasElement, 'Prazo: Jun 19')
    await userEvent.click(
      await screen.findByRole('button', { name: 'Limpar data' }),
    )

    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await expect(args.onValueChange).toHaveBeenCalledWith(null)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const CalendarPopoverAlignsToStartByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DateProperty
      ariaLabel="Prazo"
      onValueChange={ignore}
      timeZone="UTC"
      value={DATE}
      labels={ptBRPropertyLabels.date}
    />
  ),
  play: async ({ canvasElement }) => {
    await openCalendar(canvasElement, 'Prazo: Jun 19')
    await expect(positionerAlign('popover-positioner')).toBe('start')
    await closeDialog()
  },
}

export const CalendarPopoverAlignOverridesStart: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DateRangeProperty
      ariaLabel="Período"
      onValueChange={ignore}
      value={RANGE}
      labels={ptBRPropertyLabels.dateRange}
    />
  ),
  play: async ({ canvasElement }) => {
    await openCalendar(canvasElement, /^Período: /)
    await expect(positionerAlign('popover-positioner')).toBe('center')
    await closeDialog()
  },
}

export const CalendarPopoverPlacementWinsOverAlign: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex w-full justify-end">
      <DateRangeProperty
        ariaLabel="Período"
        dropdownPlacement={{ align: 'end' }}
        onValueChange={ignore}
        value={RANGE}
        labels={ptBRPropertyLabels.dateRange}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await openCalendar(canvasElement, /^Período: /)
    await expect(positionerAlign('popover-positioner')).toBe('end')
    await closeDialog()
  },
}

export const CalendarPopoverDisabledDoesNotOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DateProperty
      ariaLabel="Prazo"
      disabled
      onValueChange={ignore}
      timeZone="UTC"
      value={DATE}
      labels={ptBRPropertyLabels.date}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Prazo: Jun 19' }),
      { pointerEventsCheck: 0 },
    )

    await expect(screen.queryByRole('dialog')).toBeNull()
  },
}

const ANA = 'ana@example.com'
const BIA = 'bia@example.com'
const CAIO = 'caio@example.com'
const INVALID = 'Informe um e-mail válido.'

const openEntryForm = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Adicionar e-mail' }),
  )
  return within(await screen.findByRole('dialog', { name: 'Adicionar e-mail' }))
}

export const EntryFormLabelsEachEntry: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await expect(form.getByText('Principal')).toBeInTheDocument()
    await expect(
      form.getByRole('textbox', { name: 'Principal' }),
    ).toBeInTheDocument()
    await closeDialog()
  },
}

export const EntryFormSingleLabelHidesEntryLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[ANA]}
      labels={{ ...ptBRPropertyLabels.email, entries: ['Principal'] }}
    />
  ),
  play: async ({ canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await expect(
      form.getByRole('textbox', { name: 'Principal' }),
    ).toBeInTheDocument()
    await expect(form.queryByText('Principal')).toBeNull()
    await closeDialog()
  },
}

export const EntryFormFallsBackPastTheLabels: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={['a@example.com', 'b@example.com', 'c@example.com']}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const form = await openEntryForm(canvasElement)
    const fields = form.getAllByRole('textbox')

    await expect(form.getByText('3')).toBeInTheDocument()
    await expect(fields).toHaveLength(3)
    await expect(fields[2]?.getAttribute('aria-label')).toBe('Adicionar e-mail')
    await closeDialog()
  },
}

export const EntryFormNoRemoveWithSingleDraft: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await expect(form.queryByRole('button', { name: /Remover/ })).toBeNull()
    await closeDialog()
  },
}

export const EntryFormRemovesTheDraftAtItsIndex: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={onValueChange}
      value={[ANA, BIA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await userEvent.click(
      form.getByRole('button', { name: 'Remover Secundário e-mail' }),
    )

    await expect(form.getAllByRole('textbox')).toHaveLength(1)
    await expect(form.getByRole('textbox', { name: 'Principal' })).toHaveValue(
      ANA,
    )

    await userEvent.click(form.getByRole('button', { name: 'Salvar' }))
    await expect(args.onValueChange).toHaveBeenCalledWith([ANA])
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const EntryFormForwardsTypingWithTheFieldIndex: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={onValueChange}
      value={[ANA, BIA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const form = await openEntryForm(canvasElement)
    const second = form.getByRole('textbox', { name: 'Secundário' })

    await userEvent.clear(second)
    await userEvent.type(second, 'novo@example.com')

    await expect(second).toHaveValue('novo@example.com')
    await expect(form.getByRole('textbox', { name: 'Principal' })).toHaveValue(
      ANA,
    )

    await userEvent.click(form.getByRole('button', { name: 'Salvar' }))
    await expect(args.onValueChange).toHaveBeenCalledWith([
      ANA,
      'novo@example.com',
    ])
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const EntryFormSavesOnEnterWithoutReachingThePopup: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={onValueChange}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const form = await openEntryForm(canvasElement)
    const field = form.getByRole('textbox', { name: 'Principal' })
    const outer = fn()
    document.addEventListener('keydown', outer)

    await userEvent.type(field, '{Enter}')
    document.removeEventListener('keydown', outer)

    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await expect(outer).not.toHaveBeenCalled()
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const EntryFormIgnoresOtherKeys: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={onValueChange}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await userEvent.type(form.getByRole('textbox', { name: 'Principal' }), 'a')

    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(screen.getByRole('dialog')).toBeInTheDocument()
    await closeDialog()
  },
}

export const EntryFormSavesThroughSubmitWithoutNativeValidation: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={onValueChange}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await expect(
      form.getByRole('button', { name: 'Salvar' }).closest('form')?.noValidate,
    ).toBe(true)

    await userEvent.click(form.getByRole('button', { name: 'Salvar' }))

    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const EntryFormAddAnotherDisabledWhenNotAllowed: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[ANA, BIA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await expect(
      form.getByRole('button', { name: 'Adicionar outro' }),
    ).toBeDisabled()
    await closeDialog()
  },
}

export const EntryFormAddAnotherAddsAnEntry: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={ignore}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const form = await openEntryForm(canvasElement)

    await userEvent.click(form.getByRole('button', { name: 'Adicionar outro' }))

    await expect(form.getAllByRole('textbox')).toHaveLength(2)
    await expect(form.getByRole('textbox', { name: 'Secundário' })).toHaveValue(
      '',
    )
    await closeDialog()
  },
}

export const EntryFormAnnouncesFieldErrorsAndConsumerRefusal: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      errorMessage="Já existe no workspace."
      onValueChange={onValueChange}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const form = await openEntryForm(canvasElement)
    const field = form.getByRole('textbox', { name: 'Principal' })

    await userEvent.type(field, 'ana')
    await userEvent.click(form.getByRole('button', { name: 'Salvar' }))

    const alerts = await form.findAllByRole('alert')
    await expect(alerts.map((alert) => alert.textContent)).toEqual([
      'Informe um e-mail válido.',
      'Já existe no workspace.',
    ])
    await expect(field.getAttribute('aria-invalid')).toBe('true')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await closeDialog()
  },
}

const documents = { label: 'Documentos', value: 'documents' }
const returns = { label: 'Retorno', value: 'return' }
const multiOptions = [documents, returns]

const multiPeople = [
  { fallback: 'AM', label: 'Ana Martins', value: 'ana' },
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
]

const closeList = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

export const MultiSelectEmptyAddChipNamesItselfWithPlaceholder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PeopleProperty
      ariaLabel="Pessoas"
      onValueChange={ignore}
      options={multiPeople}
      placeholder="Adicionar responsável"
      value={[]}
      labels={ptBRPropertyLabels.people}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar responsável',
    })
    const icon = trigger.querySelector('svg')

    await expect(trigger.textContent).toBe('Adicionar responsável')
    await expect(isIcon(icon, UserPlusIcon)).toBe(true)
    await expect(trigger.getAttribute('data-slot')).toBe('property-surface')
    await expect(trigger.getAttribute('data-empty')).toBe('true')
    await expect(icon?.classList.contains('size-4')).toBe(true)
    await expect(icon?.getBoundingClientRect().width).toBe(16)
    await expect(
      canvasElement
        .querySelector('[data-slot="combobox-chips"]')
        ?.classList.contains('focus-within:ring-0'),
    ).toBe(true)
  },
}

export const MultiSelectEmptyAddChipShowsAddIcon: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      onValueChange={ignore}
      options={multiOptions}
      value={[]}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar tag',
    })

    await expect(trigger.textContent).toBe('Adicionar tag')
    await expect(isIcon(trigger.querySelector('svg'), TagIcon)).toBe(true)
  },
}

export const MultiSelectValuesNameRemovalAndCollapseAddChip: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      onValueChange={ignore}
      options={multiOptions}
      value={['documents']}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('button', { name: 'Remover tag Documentos' }),
    ).toBeVisible()
    const trigger = canvas.getByRole('button', { name: 'Adicionar tag' })
    await expect(trigger.textContent).toBe('')
    await expect(trigger.className).toContain('w-6')
    await expect(trigger.getBoundingClientRect().width).toBe(24)
    await expect(trigger.hasAttribute('data-empty')).toBe(false)
  },
}

export const MultiSelectReportsAddedOption: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ action }) => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      action={action}
      options={multiOptions}
      value={['documents']}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Adicionar tag' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Retorno' }),
    )

    await expect(args.action).toHaveBeenCalledTimes(1)
    await expect(args.action).toHaveBeenCalledWith(['documents', 'return'], {
      added: returns,
      previousValue: ['documents'],
      removed: null,
    })
    await closeList()
  },
}

export const MultiSelectReportsRemovedOption: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ action }) => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      action={action}
      options={multiOptions}
      value={['documents', 'return']}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Remover tag Retorno',
      }),
    )

    await expect(args.action).toHaveBeenCalledTimes(1)
    await expect(args.action).toHaveBeenCalledWith(['documents'], {
      added: null,
      previousValue: ['documents', 'return'],
      removed: returns,
    })
  },
}

export const MultiSelectCustomTriggerReplacesChips: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      display="count"
      onValueChange={ignore}
      options={multiOptions}
      value={[]}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.queryByRole('button', { name: 'Adicionar tag' }),
    ).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Tags: 0 Tags' }))

    await expect(
      await screen.findByRole('option', { name: 'Documentos' }),
    ).toBeInTheDocument()
    await closeList()
  },
}

export const MultiSelectAlignsToEndByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex w-full justify-end">
      <TagsProperty
        placeholder="Adicionar uma tag"
        className="w-auto"
        onValueChange={ignore}
        options={multiOptions}
        value={[]}
        labels={ptBRPropertyLabels.tags}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Adicionar tag' }),
    )
    await screen.findByRole('option', { name: 'Documentos' })

    await expect(positionerAlign('combobox-positioner')).toBe('end')
    await closeList()
  },
}

export const MultiSelectPlacementOverridesAlign: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      dropdownPlacement={{ align: 'start' }}
      onValueChange={ignore}
      options={multiOptions}
      value={[]}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Adicionar tag' }),
    )
    await screen.findByRole('option', { name: 'Documentos' })

    await expect(positionerAlign('combobox-positioner')).toBe('start')
    await closeList()
  },
}

export const MultiSelectLoadingAndEmptyLabels: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TagsProperty
      placeholder="Adicionar uma tag"
      isLoading
      onValueChange={ignore}
      options={[]}
      value={[]}
      labels={ptBRPropertyLabels.tags}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Adicionar tag' }),
    )

    await expect(
      await screen.findByText('Carregando tags…'),
    ).toBeInTheDocument()
    await expect(
      screen.getByText('Nenhuma tag encontrada.'),
    ).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByText('Carregando tags…')).toBeNull(),
    )
  },
}

const externalValue: { set?: (next: readonly string[]) => void } = {}

function ExternalValue() {
  const [value, setValue] = useState<readonly string[]>([ANA])

  useEffect(() => {
    externalValue.set = setValue
    return () => {
      externalValue.set = undefined
    }
  }, [])

  return (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      onValueChange={setValue}
      value={value}
      labels={ptBRPropertyLabels.email}
    />
  )
}

const draftsOf = () =>
  within(screen.getByRole('dialog'))
    .getAllByRole<HTMLInputElement>('textbox')
    .map((field) => field.value)

const replaceText = async (field: HTMLElement, text: string) => {
  await userEvent.clear(field)
  if (text) await userEvent.type(field, text)
}

export const EntryListOpensWithTheValueAsDrafts: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={ignore}
      value={[ANA, BIA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    await openEntryForm(canvasElement)

    await expect(draftsOf()).toEqual([ANA, BIA])
    await closeDialog()
  },
}

export const EntryListOpensWithOneBlankDraftWhenEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={ignore}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const editor = await openEntryForm(canvasElement)

    await expect(draftsOf()).toEqual([''])
    await expect(editor.queryByRole('alert')).toBeNull()
    await closeDialog()
  },
}

export const EntryListReopeningDiscardsTyping: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={ignore}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const editor = await openEntryForm(canvasElement)
    await replaceText(
      editor.getByRole('textbox', { name: 'Principal' }),
      'xyz@example.com',
    )
    await closeDialog()

    await openEntryForm(canvasElement)

    await expect(draftsOf()).toEqual([ANA])
    await closeDialog()
  },
}

export const EntryListNewValueWhileOpenKeepsDrafts: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ExternalValue />,
  play: async ({ canvasElement }) => {
    const editor = await openEntryForm(canvasElement)
    await replaceText(
      editor.getByRole('textbox', { name: 'Principal' }),
      'typing@example.com',
    )

    externalValue.set?.([BIA])

    await expect(await within(canvasElement).findByText(BIA)).toBeVisible()
    await expect(draftsOf()).toEqual(['typing@example.com'])
    await closeDialog()
  },
}

export const EntryListEditingADraftClearsOnlyItsError: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ action }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={action}
      value={[ANA, BIA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const editor = await openEntryForm(canvasElement)
    const first = editor.getByRole('textbox', { name: 'Principal' })
    const second = editor.getByRole('textbox', { name: 'Secundário' })

    await replaceText(first, 'ab')
    await replaceText(second, 'cd')
    await userEvent.click(editor.getByRole('button', { name: 'Salvar' }))

    await expect(
      editor.getAllByRole('alert').map((alert) => alert.textContent),
    ).toEqual([INVALID, INVALID])

    await userEvent.type(first, 'c@example.com')

    await expect(
      editor.getAllByRole('alert').map((alert) => alert.textContent),
    ).toEqual([INVALID])
    await expect(first.getAttribute('aria-invalid')).toBeNull()
    await expect(second.getAttribute('aria-invalid')).toBe('true')
    await expect(args.action).not.toHaveBeenCalled()
    await closeDialog()
  },
}

export const EntryListAddsAndRemovesDrafts: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={ignore}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const editor = await openEntryForm(canvasElement)

    await userEvent.click(
      editor.getByRole('button', { name: 'Adicionar outro' }),
    )
    await expect(draftsOf()).toEqual([ANA, ''])

    await userEvent.click(
      editor.getByRole('button', { name: 'Remover Principal e-mail' }),
    )

    await expect(draftsOf()).toEqual([''])
    await closeDialog()
  },
}

export const EntryListAddAnotherOnlyWhileValidAndUnderLimit: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={ignore}
      value={[ANA]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ canvasElement }) => {
    const editor = await openEntryForm(canvasElement)
    const addAnother = editor.getByRole('button', { name: 'Adicionar outro' })
    const first = editor.getByRole('textbox', { name: 'Principal' })

    await expect(addAnother).toBeEnabled()

    await replaceText(first, 'ab')
    await expect(addAnother).toBeDisabled()

    await replaceText(first, ANA)
    await expect(addAnother).toBeEnabled()
    await userEvent.click(addAnother)

    await expect(draftsOf()).toHaveLength(2)
    await userEvent.type(
      editor.getByRole('textbox', { name: 'Secundário' }),
      BIA,
    )
    await expect(addAnother).toBeDisabled()
    await closeDialog()
  },
}

export const EntryListSavesParsedDraftsWithTheDiff: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ action }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={action}
      value={[ANA, BIA]}
      labels={{
        ...ptBRPropertyLabels.email,
        entries: ['Principal', 'Secundário', 'Terciário'],
      }}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const editor = await openEntryForm(canvasElement)

    await userEvent.click(
      editor.getByRole('button', { name: 'Adicionar outro' }),
    )
    await userEvent.type(
      editor.getByRole('textbox', { name: 'Terciário' }),
      CAIO,
    )
    await replaceText(
      editor.getByRole('textbox', { name: 'Principal' }),
      `  ${ANA}  `,
    )
    await replaceText(editor.getByRole('textbox', { name: 'Secundário' }), '')

    await userEvent.click(editor.getByRole('button', { name: 'Salvar' }))

    await expect(args.action).toHaveBeenCalledTimes(1)
    await expect(args.action).toHaveBeenCalledWith([ANA, CAIO], {
      added: CAIO,
      previousValue: [ANA, BIA],
      removed: BIA,
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const EntryListInvalidDraftKeepsThePopupOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ action }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={action}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const editor = await openEntryForm(canvasElement)

    await userEvent.type(
      editor.getByRole('textbox', { name: 'Principal' }),
      'ab',
    )
    await userEvent.click(editor.getByRole('button', { name: 'Salvar' }))

    await expect(args.action).not.toHaveBeenCalled()
    await expect(
      editor.getAllByRole('alert').map((alert) => alert.textContent),
    ).toEqual([INVALID])
    await expect(screen.getByRole('dialog')).toBeInTheDocument()
    await closeDialog()
  },
}

export const EntryListDuplicateReportedOnTheSecondDraft: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ action }) => (
    <EmailProperty
      ariaLabel="E-mails"
      placeholder="Sem e-mail"
      action={action}
      value={[]}
      labels={ptBRPropertyLabels.email}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const editor = await openEntryForm(canvasElement)

    await userEvent.type(
      editor.getByRole('textbox', { name: 'Principal' }),
      ANA,
    )
    await userEvent.click(
      editor.getByRole('button', { name: 'Adicionar outro' }),
    )
    await userEvent.type(
      editor.getByRole('textbox', { name: 'Secundário' }),
      ANA,
    )
    await userEvent.click(editor.getByRole('button', { name: 'Salvar' }))

    await expect(args.action).not.toHaveBeenCalled()
    await expect(
      editor.getAllByRole('alert').map((alert) => alert.textContent),
    ).toEqual(['Este e-mail já está na lista.'])
    await expect(
      editor
        .getByRole('textbox', { name: 'Principal' })
        .getAttribute('aria-invalid'),
    ).toBeNull()
    await expect(
      editor
        .getByRole('textbox', { name: 'Secundário' })
        .getAttribute('aria-invalid'),
    ).toBe('true')
    await closeDialog()
  },
}
