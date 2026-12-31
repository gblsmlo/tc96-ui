import {
  RecordDialogCalendar1,
  RecordDialogContacts1,
  RecordDialogDocuments1,
  RecordDialogFinance8,
  RecordDialogTasks1,
} from '@tc96/blocks/records/record-dialog'
import {
  recordDialogCalendarPeople,
  recordDialogCalendarSlot,
} from '../../../records/fixtures/record-dialog-calendar.ts'
import { useRecordDialogContacts1Options } from '../../../records/fixtures/record-dialog-contacts-1.ts'
import { recordDialogDocumentNoteOptions } from '../../../records/fixtures/record-dialog-documents.ts'
import { recordDialogTaskOptions } from '../../../records/fixtures/record-dialog-tasks.ts'
import {
  household,
  householdExpenseCategories,
} from '../../../records/record-dialog-finance/fixtures/household.ts'
import {
  recordDialogFinance8Labels,
  recordDialogFinance8Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { recordDialogFinance8Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-8'
import { withTexts } from '@tc96/core/texts'
import {
  recordDialogTasks1DisplayLabels,
  recordDialogTasks1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-tasks'
import { recordDialogTasks1Schema } from '@tc96/blocks/records/record-dialog-tasks/record-dialog-tasks-1'
import {
  recordDialogCalendar1DisplayLabels,
  recordDialogCalendar1Labels,
  recordDialogCalendar1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-calendar'
import { recordDialogCalendar1Schema } from '@tc96/blocks/records/record-dialog-calendar/record-dialog-calendar-1'
import { recordDialogContacts1Schema } from '@tc96/blocks/records/record-dialog-contacts/record-dialog-contacts-1'
import { recordDialogContacts1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-contacts'
import {
  recordDialogDocuments1Labels,
  recordDialogDocuments1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-documents'
import { recordDialogDocuments1Schema } from '@tc96/blocks/records/record-dialog-documents/record-dialog-documents-1'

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
  const contactOptions = useRecordDialogContacts1Options()
  return (
    <>
      <RecordDialogFinance8
        labels={recordDialogFinance8Labels}
        schema={withTexts(
          recordDialogFinance8Schema,
          recordDialogFinance8Texts,
        )}
        {...dialog('expense')}
        freeCents={77_000}
        house={household}
        locale="pt-BR"
        onCreate={() => undefined}
        options={{ categoryId: householdExpenseCategories }}
      />
      <RecordDialogTasks1
        displayLabels={recordDialogTasks1DisplayLabels}
        schema={withTexts(recordDialogTasks1Schema, recordDialogTasks1Texts)}
        {...dialog('task')}
        defaultValues={{ status: 'todo', visibility: 'workspace' }}
        onCreate={() => undefined}
        options={recordDialogTaskOptions}
      />
      <RecordDialogCalendar1
        displayLabels={recordDialogCalendar1DisplayLabels}
        labels={recordDialogCalendar1Labels}
        schema={withTexts(
          recordDialogCalendar1Schema,
          recordDialogCalendar1Texts,
        )}
        {...dialog('event')}
        locale="pt-BR"
        onCreate={() => undefined}
        people={recordDialogCalendarPeople}
        slot={recordDialogCalendarSlot}
        timeZone="America/Sao_Paulo"
      />
      <RecordDialogContacts1
        schema={withTexts(
          recordDialogContacts1Schema,
          recordDialogContacts1Texts,
        )}
        {...dialog('contact')}
        {...contactOptions}
        onCreate={() => undefined}
      />
      <RecordDialogDocuments1
        labels={recordDialogDocuments1Labels}
        schema={withTexts(
          recordDialogDocuments1Schema,
          recordDialogDocuments1Texts,
        )}
        {...dialog('note')}
        onSave={() => undefined}
        options={recordDialogDocumentNoteOptions}
      />
    </>
  )
}
