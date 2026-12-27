import { RecordDialogCalendar1 } from '@tc96/blocks/records/record-dialog-calendar/record-dialog-calendar-1'
import { RecordDialogContacts1 } from '@tc96/blocks/records/record-dialog-contacts/record-dialog-contacts-1'
import { RecordDialogDocuments1 } from '@tc96/blocks/records/record-dialog-documents/record-dialog-documents-1'
import { RecordDialogFinance8 } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-8'
import { RecordDialogTasks1 } from '@tc96/blocks/records/record-dialog-tasks/record-dialog-tasks-1'
import {
  recordDialogCalendarPeople,
  recordDialogCalendarSlot,
} from '../../../records/fixtures/record-dialog-calendar.ts'
import {
  recordDialogContacts1Companies,
  recordDialogContacts1Roles,
} from '../../../records/fixtures/record-dialog-contacts-1.ts'
import { recordDialogDocumentNoteOptions } from '../../../records/fixtures/record-dialog-documents.ts'
import { recordDialogTaskOptions } from '../../../records/fixtures/record-dialog-tasks.ts'
import { recordDialogCalendar1PtBr } from '../../../records/record-dialog-calendar/fixtures/record-dialog-calendar-1-texts.ts'
import { recordDialogContacts1PtBr } from '../../../records/record-dialog-contacts/fixtures/record-dialog-contacts-1-texts.ts'
import { recordDialogDocuments1PtBr } from '../../../records/record-dialog-documents/fixtures/record-dialog-documents-1-texts.ts'
import {
  household,
  householdExpenseCategories,
} from '../../../records/record-dialog-finance/fixtures/household.tsx'
import { recordDialogFinance8PtBr } from '../../../records/record-dialog-finance/fixtures/record-dialog-finance-8-texts.ts'
import { recordDialogTasks1PtBr } from '../../../records/record-dialog-tasks/fixtures/record-dialog-tasks-1-texts.ts'

/** The dialogs of the catalog an app opens from `onAction`, one per action of `platformActions`. */
export function PlatformDialogs({
  action,
  onClose,
}: Readonly<{ action: string | undefined; onClose: () => void }>) {
  const dialog = (id: string) => ({
    onOpenChange: (open: boolean) => {
      if (!open) onClose()
    },
    open: action === id,
  })
  return (
    <>
      <RecordDialogFinance8
        {...recordDialogFinance8PtBr}
        {...dialog('expense')}
        categories={householdExpenseCategories}
        freeCents={77_000}
        house={household}
        locale="pt-BR"
        onCreate={() => true}
      />
      <RecordDialogTasks1
        {...recordDialogTasks1PtBr}
        {...dialog('task')}
        defaultValues={{ status: 'todo', visibility: 'workspace' }}
        onCreate={() => undefined}
        options={recordDialogTaskOptions}
      />
      <RecordDialogCalendar1
        {...recordDialogCalendar1PtBr}
        {...dialog('event')}
        locale="pt-BR"
        onCreate={() => undefined}
        people={recordDialogCalendarPeople}
        slot={recordDialogCalendarSlot}
        timeZone="America/Sao_Paulo"
      />
      <RecordDialogContacts1
        {...recordDialogContacts1PtBr}
        {...dialog('contact')}
        companies={recordDialogContacts1Companies}
        onCreate={() => undefined}
        roles={recordDialogContacts1Roles}
      />
      <RecordDialogDocuments1
        {...recordDialogDocuments1PtBr}
        {...dialog('note')}
        onSave={() => undefined}
        options={recordDialogDocumentNoteOptions}
      />
    </>
  )
}
