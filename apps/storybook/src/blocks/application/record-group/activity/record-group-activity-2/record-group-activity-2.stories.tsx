import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog5 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-5'
import { RecordGroupActivity2 as RecordGroupActivity2Block } from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-2'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { recordDialog5People } from '../../../record-dialog/fixtures/record-dialog-5.ts'
import {
  compareNotes,
  initialNotes,
  type Note,
  noteAuthor,
  noteAuthorOf,
  noteFilters,
  noteRecordName,
  noteSortOptions,
  notesLabels,
  notesNow,
  toGroupNote,
} from '../../fixtures/notes.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

const now = new Date(notesNow)

const copyLink = (_id: string) => undefined

function Notes(controls: Readonly<ShellControls>) {
  const [notes, setNotes] = useState<readonly Note[]>(initialNotes)
  const [editing, setEditing] = useState<Note | null>(null)
  const [open, setOpen] = useState(false)
  const { filter, rows } = useStoryFilter({
    compare: compareNotes,
    fieldOf: noteAuthorOf,
    filters: noteFilters,
    rows:
      controls.empty || controls.loading
        ? []
        : notes.map((note) => toGroupNote(note)),
    sortOptions: noteSortOptions,
  })

  const openNote = (note: Note | null) => {
    setEditing(note)
    setOpen(true)
  }

  return (
    <>
      <RecordGroupActivity2Block
        labels={notesLabels}
        locale="pt-BR"
        notes={rows}
        now={now}
        onOpenNote={(id) =>
          openNote(notes.find((note) => note.id === id) ?? null)
        }
        {...shellProps(controls, filter)}
        onAdd={
          controls.add
            ? () => {
                controls.onAdd()
                openNote(null)
              }
            : undefined
        }
      />
      <RecordDialog5
        note={editing}
        onCopyLink={copyLink}
        onOpenChange={setOpen}
        onSave={(values) =>
          setNotes((current) => {
            const saved: Note = {
              author: editing?.author ?? noteAuthor,
              id: editing?.id ?? `note-${current.length + 1}`,
              ...values,
              updatedAt: notesNow,
            }
            return [saved, ...current.filter((note) => note.id !== saved.id)]
          })
        }
        open={open}
        people={recordDialog5People}
        recordName={noteRecordName}
      />
    </>
  )
}

const meta = {
  args: shellArgs,
  argTypes: shellArgTypes,
  component: Notes,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Activity/RecordGroupActivity2',
} satisfies Meta<typeof Notes>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupActivity2: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The notes of a record: each row is a button with the author avatar, the title in ink, the first lines of the body muted and the relative date as a `time`; `onOpenNote` receives the note id. The header carries the count and the three standard actions, each only with its prop: View all (`onViewAll`), the filter (`filter`) and add (`onAdd`). The block never opens a dialog and filters nothing: the story keeps the filter state, passes the visible notes and mounts one [Blocks/Application/Record Dialog/Notes/RecordDialog5](?path=/story/blocks-application-record-dialog-notes-recorddialog5-playground--playground) that serves both the create and the open requests. Use the controls to switch the variant, the actions and the loading, empty and error states.',
      },
      source: { inlineLimit: 250 },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Notas/ })

    await expect(group).toHaveAccessibleName('Notas 2')
    await expect(
      Array.from(
        group.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual([
      'record-group-view-all',
      'record-group-filter-trigger',
      'button',
    ])
    await expect(
      Array.from(
        group.querySelectorAll('[data-slot="record-group-link-name"]'),
        (name) => name.textContent,
      ),
    ).toEqual([
      'Preferências de contato Prefere contato por WhatsApp depois das 18h.',
      'Nota sem título Esta nota não tem conteúdo',
    ])
    await expect(
      Array.from(group.querySelectorAll('time'), (time) => time.textContent),
    ).toEqual(['há 2 minutos', 'há 3 dias'])

    await userEvent.click(canvas.getByRole('button', { name: 'Ver tudo' }))
    await expect(args.onViewAll).toHaveBeenCalledOnce()
    await expect(
      canvas.getByRole('button', { name: 'Nova nota' }),
    ).toBeVisible()
  },
}
