import {
  Calendar1,
  type Calendar1Props,
  type CalendarEntry,
  type CalendarPeriod,
  type CalendarSlot,
  calendarWindow,
} from '@tc96/blocks/data/calendar/calendar-1'
import {
  RecordDialogCalendar1,
  type RecordDialogCalendar1Values,
} from '@tc96/blocks/records/record-dialog-calendar/record-dialog-calendar-1'
import { ToastProvider, toastManager } from '@tc96/primitives/toast'
import { useMemo, useState } from 'react'
import { recordDialogCalendar1PtBr } from '../../../records/record-dialog-calendar/fixtures/record-dialog-calendar-1-texts.ts'
import type { CollectionScreenAction } from '../../shared/collection-resource.ts'
import { useCollectionScreen } from '../../shared/collection-screen.tsx'
import {
  dialogDraftOf,
  dialogPeopleOf,
  dialogSlotOf,
  entryEditedBy,
  entryFromDialog,
  entrySlotOf,
} from './calendar-1-server.ts'
import { calendarAnchor, calendarTimeZone, owners } from './calendar-1.ts'
import { calendarResource } from './calendar-api.ts'

const people = dialogPeopleOf(owners)

/** The calendar over its endpoints: the window of the period goes with the query, and the dialogs send their records. */
export function CalendarScreen(props: Omit<Calendar1Props, 'records'>) {
  const [anchor, setAnchor] = useState(calendarAnchor)
  const [period, setPeriod] = useState<CalendarPeriod>('week')
  const [slot, setSlot] = useState<CalendarSlot | 'toolbar' | null>(null)
  const [editing, setEditing] = useState<CalendarEntry | null>(null)
  const params = useMemo(() => {
    const { from, to } = calendarWindow(anchor, period, calendarTimeZone)
    return { from, to }
  }, [anchor, period])
  const { blockProps, dialogs, send } = useCollectionScreen(calendarResource, {
    params,
  })
  const { records } = blockProps

  const tell = (title: string, entry: CalendarEntry) =>
    toastManager.add({ description: entry.title, title })

  const cancel = async (action: CollectionScreenAction) => {
    const canceled = records.filter(({ id }) => action.ids?.includes(id))
    if (canceled.length === 0 || !(await send(action))) return
    const toastId = toastManager.add({
      actionProps: {
        children: 'Desfazer',
        onClick: () => {
          for (const record of canceled) void send({ record, type: 'add' })
          toastManager.close(toastId)
        },
      },
      description: canceled.map(({ title }) => title).join(', '),
      title:
        canceled.length === 1
          ? 'Compromisso cancelado'
          : `${canceled.length} compromissos cancelados`,
    })
  }

  const create = async (values: RecordDialogCalendar1Values) => {
    const record = entryFromDialog(`novo-${crypto.randomUUID()}`, values)
    if (await send({ record, type: 'add' })) tell('Compromisso criado', record)
  }

  const edit = async (values: RecordDialogCalendar1Values) => {
    if (!editing) return
    const record = entryEditedBy(editing, values)
    if (await send({ id: record.id, record, type: 'replace' }))
      tell('Compromisso atualizado', record)
  }

  return (
    <ToastProvider
      position="bottom-center"
      viewportProps={{ 'aria-label': 'Notificações' }}
    >
      <Calendar1
        {...props}
        {...(blockProps as unknown as Calendar1Props)}
        anchor={anchor}
        defaultState={undefined}
        locale="pt-BR"
        onAction={async (action) => {
          props.onAction?.(action)
          const sent = action as CollectionScreenAction
          if (action.type === 'create') setSlot('toolbar')
          else if (action.type === 'run' && action.action === 'open')
            setEditing(records.find(({ id }) => id === sent.ids?.[0]) ?? null)
          else if (action.type === 'run') void cancel(sent)
          else if (action.type === 'event' && action.event === 'createAt')
            setSlot(action.payload)
          else if (action.type === 'event') {
            if (await send(sent)) tell('Reagendado', action.payload.record)
          } else blockProps.onAction(sent)
        }}
        onAnchorChange={setAnchor}
        onPeriodChange={setPeriod}
        onStateChange={(next, change) => {
          blockProps.onStateChange(next, change)
          props.onStateChange?.(next, change)
        }}
        period={period}
      />
      <RecordDialogCalendar1
        {...recordDialogCalendar1PtBr}
        key={slot === null || slot === 'toolbar' ? String(slot) : slot.start}
        locale="pt-BR"
        onCreate={create}
        onOpenChange={(open) => {
          if (!open) setSlot(null)
        }}
        open={slot !== null}
        people={people}
        slot={dialogSlotOf(
          slot === null || slot === 'toolbar' ? undefined : slot,
          anchor,
          calendarTimeZone,
        )}
        timeZone={calendarTimeZone}
      />
      <RecordDialogCalendar1
        {...recordDialogCalendar1PtBr}
        draft={editing ? dialogDraftOf(editing) : undefined}
        key={editing?.id ?? 'closed'}
        locale="pt-BR"
        onCreate={edit}
        onOpenChange={(open) => {
          if (!open) setEditing(null)
        }}
        open={editing !== null}
        people={people}
        slot={dialogSlotOf(
          editing ? entrySlotOf(editing) : undefined,
          anchor,
          calendarTimeZone,
        )}
        texts={{ createMore: '', title: 'Editar compromisso' }}
        timeZone={calendarTimeZone}
      />
      {dialogs}
    </ToastProvider>
  )
}
