import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogCalendar1 } from '@tc96/blocks/application/record-dialog/calendar/record-dialog-calendar-1'
import {
  Calendar1,
  type Calendar1Props,
  type CalendarEntry,
  type CalendarPeriod,
  type CalendarSlot,
  calendarWindow,
} from '@tc96/blocks/data/calendar/calendar-1'
import { ToastProvider, toastManager } from '@tc96/primitives/toast'
import { useEffect, useMemo, useRef, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  calendarAnchor,
  calendarNow,
  calendarTimeZone,
  entries,
  entriesBetween,
  owners,
} from './fixtures/calendar-1.ts'
import {
  arrangeEntries,
  type CalendarArrangement,
  calendarLatency,
  dialogDraftOf,
  dialogPeopleOf,
  dialogSlotOf,
  entryEditedBy,
  entryFromDialog,
  entrySlotOf,
  pageOfEntries,
  rescheduleRefusal,
  wait,
} from './fixtures/calendar-1-server.ts'
import { recordDialogCalendar1PtBr } from '../../../vocabulary/pt-br/blocks/application/record-dialog/calendar/record-dialog-calendar-1.ts'
import { calendar1DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/calendar/calendar-1/calendar-1-definition.ts'

const { from, to } = calendarWindow(calendarAnchor, 'week', calendarTimeZone)

const meta = {
  args: {
    anchor: calendarAnchor,
    now: calendarNow,
    onAction: fn(),
    onAnchorChange: fn(),
    onPeriodChange: fn(),
    onStateChange: fn(),
    owners,
    period: 'week',
    records: entriesBetween(entries, from, to),
    timeZone: calendarTimeZone,
  },
  component: metaComponent<Calendar1Props>(Calendar1),
  decorators: [
    (Story) => (
      <div className="flex h-[40rem] flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Calendar',
} satisfies Meta<Calendar1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Calendar1',
  render: function Render(args) {
    const [records, setRecords] = useState<CalendarEntry[]>(entries)
    const [view, setView] = useState({
      anchor: calendarAnchor,
      period: 'week' as CalendarPeriod,
    })
    const [loaded, setLoaded] = useState(view)
    const [slot, setSlot] = useState<CalendarSlot | 'toolbar' | null>(null)
    const [editing, setEditing] = useState<CalendarEntry | null>(null)
    const [arrangement, setArrangement] = useState<CalendarArrangement>({
      filters: {},
      layout: 'calendar',
      sort: { direction: 'asc', id: 'when' },
    })
    const nextId = useRef(1)
    const people = useMemo(() => dialogPeopleOf(owners), [])

    useEffect(() => {
      if (loaded === view) return
      const timer = setTimeout(() => setLoaded(view), calendarLatency.load)
      return () => clearTimeout(timer)
    }, [loaded, view])

    const range = calendarWindow(loaded.anchor, loaded.period, calendarTimeZone)
    const arranged = arrangeEntries(
      entriesBetween(records, range.from, range.to),
      arrangement,
    )
    const paged = pageOfEntries(arranged, arrangement)

    return (
      <ToastProvider
        position="bottom-center"
        viewportProps={{ 'aria-label': 'Notificações' }}
      >
        <Calendar1
          definition={calendar1DefinitionPtBr}
          locale="pt-BR"
          {...args}
          anchor={view.anchor}
          onStateChange={(next, change) => {
            args.onStateChange?.(next, change)
            setArrangement({
              filters: next.filters,
              layout: next.layout,
              page: next.page,
              pageSize: next.pageSize,
              sort: next.sort,
            })
          }}
          onAction={async (action) => {
            args.onAction?.(action)
            if (action.type === 'create') setSlot('toolbar')
            if (action.type === 'run' && action.action === 'open') {
              const entry = records.find(({ id }) => id === action.ids?.[0])
              if (entry) setEditing(entry)
              return
            }
            if (action.type === 'run' && action.action === 'cancel') {
              const ids = new Set(action.ids)
              const canceled = records.filter(({ id }) => ids.has(id))
              if (canceled.length === 0) return
              setRecords((current) => current.filter(({ id }) => !ids.has(id)))
              const toastId = toastManager.add({
                actionProps: {
                  children: 'Desfazer',
                  onClick: () => {
                    setRecords((current) => [...current, ...canceled])
                    toastManager.close(toastId)
                  },
                },
                description: canceled.map(({ title }) => title).join(', '),
                title:
                  canceled.length === 1
                    ? 'Compromisso cancelado'
                    : `${canceled.length} compromissos cancelados`,
              })
              return
            }
            if (action.type !== 'event') return
            if (action.event === 'createAt') setSlot(action.payload)
            if (action.event !== 'reschedule') return
            const change = action.payload
            await wait(calendarLatency.save)
            const refusal = rescheduleRefusal(records, change)
            if (refusal) {
              toastManager.add({
                description: refusal,
                title: 'Não foi possível reagendar',
                type: 'error',
              })
              return
            }
            setRecords((current) =>
              current.map((entry) =>
                entry.id === change.recordKey
                  ? {
                      ...entry,
                      allDay: change.isAllDay,
                      end: change.end ? change.end.toISOString() : null,
                      start: change.start.toISOString(),
                    }
                  : entry,
              ),
            )
            toastManager.add({
              description: change.record.title,
              title: 'Reagendado',
            })
          }}
          onAnchorChange={(anchor) =>
            setView((current) => ({ ...current, anchor }))
          }
          onPeriodChange={(period) =>
            setView((current) => ({ ...current, period }))
          }
          pending={loaded !== view}
          period={view.period}
          pageCount={paged.pageCount}
          records={paged.records}
          total={paged.total}
        />
        <RecordDialogCalendar1
          {...recordDialogCalendar1PtBr}
          locale="pt-BR"
          key={slot === null || slot === 'toolbar' ? String(slot) : slot.start}
          onCreate={async (values) => {
            await wait(calendarLatency.save)
            const entry = entryFromDialog(`novo-${nextId.current++}`, values)
            setRecords((current) => [...current, entry])
            toastManager.add({
              description: entry.title,
              title: 'Compromisso criado',
            })
          }}
          onOpenChange={(open) => {
            if (!open) setSlot(null)
          }}
          open={slot !== null}
          people={people}
          slot={dialogSlotOf(
            slot === null || slot === 'toolbar' ? undefined : slot,
            view.anchor,
            calendarTimeZone,
          )}
          timeZone={calendarTimeZone}
        />
        <RecordDialogCalendar1
          {...recordDialogCalendar1PtBr}
          locale="pt-BR"
          draft={editing ? dialogDraftOf(editing) : undefined}
          key={editing?.id ?? 'closed'}
          onCreate={async (values) => {
            if (!editing) return
            await wait(calendarLatency.save)
            const entry = entryEditedBy(editing, values)
            setRecords((current) =>
              current.map((item) => (item.id === entry.id ? entry : item)),
            )
            toastManager.add({
              description: entry.title,
              title: 'Compromisso atualizado',
            })
          }}
          onOpenChange={(open) => {
            if (!open) setEditing(null)
          }}
          open={editing !== null}
          people={people}
          slot={dialogSlotOf(
            editing ? entrySlotOf(editing) : undefined,
            view.anchor,
            calendarTimeZone,
          )}
          texts={{ createMore: '', title: 'Editar compromisso' }}
          timeZone={calendarTimeZone}
        />
      </ToastProvider>
    )
  },
}

export const PeriodNavigation: Story = {
  render: function Render(args) {
    const [period, setPeriod] = useState<CalendarPeriod>('week')
    const [anchor, setAnchor] = useState(calendarAnchor)
    const range = calendarWindow(anchor, period, calendarTimeZone)
    return (
      <Calendar1
        definition={calendar1DefinitionPtBr}
        locale="pt-BR"
        {...args}
        anchor={anchor}
        onAnchorChange={setAnchor}
        onPeriodChange={setPeriod}
        period={period}
        records={entriesBetween(entries, range.from, range.to)}
      />
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const pressed = (name: string) =>
      expect(canvas.getByRole('button', { name })).toHaveAttribute(
        'aria-pressed',
        'true',
      )

    const title = () => canvasElement.querySelector('[aria-live="polite"]')

    await pressed('Semana')

    await userEvent.click(canvas.getByRole('button', { name: 'Dia' }))
    await pressed('Dia')
    await expect(title()).toHaveTextContent('25 de nov.')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próximo período' }),
    )
    await expect(title()).toHaveTextContent('26 de nov.')
    await userEvent.click(canvas.getByRole('button', { name: 'Hoje' }))
    await expect(title()).toHaveTextContent('25 de nov.')

    await userEvent.click(canvas.getByRole('button', { name: 'Mês' }))
    await pressed('Mês')
    await expect(title()).toHaveTextContent(/novembro/i)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próximo período' }),
    )
    await expect(title()).toHaveTextContent(/dezembro/i)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Período anterior' }),
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Semana' }))
    await pressed('Semana')
    await userEvent.click(canvas.getByRole('button', { name: 'Hoje' }))
    await expect(canvasElement.querySelector('[data-today]')).not.toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="calendar-now-line"]'),
    ).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const WorkingWeek: Story = {
  ...Default,
  name: 'Working week',
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const item = (id: string) =>
      canvasElement.querySelector(`[data-calendar-item-id="${id}"]`)
    const moveStartEarlier = async (title: string) => {
      ;(await canvas.findByRole('button', { name: `Mover ${title}` })).focus()
      await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}')
    }

    await step('a move the server accepts stays and is confirmed', async () => {
      await moveStartEarlier('Preparar pauta da reunião mensal')
      await expect(await screen.findByText('Reagendado')).toBeInTheDocument()
      await expect(item('tarefa-pauta')).toHaveTextContent('08:15')
    })

    await step(
      'a move the server refuses rolls back with the reason',
      async () => {
        await moveStartEarlier('Revisar contrato de fornecimento')
        await expect(
          await screen.findByText(
            'Uma tarefa concluída não pode ser reagendada.',
          ),
        ).toBeInTheDocument()
        await waitFor(() =>
          expect(item('tarefa-revisar-contrato')).toHaveTextContent('13:00'),
        )
      },
    )

    await step(
      'the create action opens the dialog and adds the entry',
      async () => {
        await userEvent.click(
          canvas.getByRole('button', { name: 'Novo compromisso' }),
        )
        const dialog = await screen.findByRole('dialog', {
          name: /Novo evento/,
        })
        await userEvent.type(
          within(dialog).getByRole('textbox', { name: 'Título do evento' }),
          'Kickoff com a Vértice',
        )
        await userEvent.click(
          within(dialog).getByRole('button', { name: 'Salvar' }),
        )
        await expect(
          await screen.findByText('Compromisso criado'),
        ).toBeInTheDocument()
        await expect(
          await canvas.findByRole('button', {
            name: 'Abrir detalhes: Kickoff com a Vértice',
          }),
        ).toBeInTheDocument()
      },
    )

    await step('the next period loads its own window', async () => {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Próximo período' }),
      )
      await expect(
        await canvas.findByRole('button', {
          name: 'Abrir detalhes: Reunião de planejamento de 2027',
        }),
      ).toBeInTheDocument()
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const CancelOffersUndo: Story = {
  ...Default,
  args: { defaultState: { layout: 'list' } },
  name: 'Cancel offers undo',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = 'Ligação com o contador'
    await userEvent.click(
      await canvas.findByRole('checkbox', { name: new RegExp(title) }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancelar' }),
    )
    await waitFor(() => expect(canvas.queryByText(title)).toBeNull())
    await expect(
      await screen.findByText('Compromisso cancelado'),
    ).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Desfazer' }))
    await expect(await canvas.findByText(title)).toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}
