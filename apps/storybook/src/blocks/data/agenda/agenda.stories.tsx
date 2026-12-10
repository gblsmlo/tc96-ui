import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog1 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-1'
import {
  Agenda,
  type AgendaEntry,
  type AgendaPeriod,
  type AgendaSlot,
  agendaWindow,
} from '@tc96/ui/blocks/data/agenda'
import { ToastProvider, toastManager } from '@tc96/ui/toast'
import { useEffect, useMemo, useRef, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  expectNoReloadingAnnouncement,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  agendaAnchor,
  agendaNow,
  agendaTimeZone,
  entries,
  entriesBetween,
  owners,
} from './fixtures/agenda.ts'
import {
  agendaLatency,
  byStart,
  dialogPeopleOf,
  dialogSlotOf,
  entryFromDialog,
  rescheduleRefusal,
  wait,
} from './fixtures/agenda-server.ts'

const { from, to } = agendaWindow(agendaAnchor, 'week', agendaTimeZone)

const meta = {
  args: {
    anchor: agendaAnchor,
    entries: entriesBetween(entries, from, to),
    mode: 'calendar',
    now: agendaNow,
    onAnchorChange: fn(),
    onCancel: fn(),
    onCreate: fn(),
    onKindFilterChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onOwnerFilterChange: fn(),
    onPeriodChange: fn(),
    onReschedule: fn(() => true),
    owners,
    period: 'week',
    timeZone: agendaTimeZone,
  },
  component: Agenda,
  decorators: [
    (Story) => (
      <div className="flex h-[40rem] flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Agenda',
} satisfies Meta<typeof Agenda>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Agenda',
  render: function Render(args) {
    const [records, setRecords] = useState<AgendaEntry[]>(entries)
    const [view, setView] = useState({
      anchor: agendaAnchor,
      period: 'week' as AgendaPeriod,
    })
    const [loaded, setLoaded] = useState(view)
    const [slot, setSlot] = useState<AgendaSlot | 'toolbar' | null>(null)
    const nextId = useRef(1)
    const people = useMemo(() => dialogPeopleOf(owners), [])

    useEffect(() => {
      if (loaded === view) return
      const timer = setTimeout(() => setLoaded(view), agendaLatency.load)
      return () => clearTimeout(timer)
    }, [loaded, view])

    const range = agendaWindow(loaded.anchor, loaded.period, agendaTimeZone)
    const windowEntries = entriesBetween(records, range.from, range.to).sort(
      byStart,
    )

    return (
      <ToastProvider position="bottom-center">
        <Agenda
          {...args}
          anchor={view.anchor}
          entries={windowEntries}
          onAnchorChange={(anchor) =>
            setView((current) => ({ ...current, anchor }))
          }
          onCancel={(entryId) => {
            const entry = records.find(({ id }) => id === entryId)
            if (!entry) return
            setRecords((current) => current.filter(({ id }) => id !== entryId))
            const toastId = toastManager.add({
              actionProps: {
                children: 'Desfazer',
                onClick: () => {
                  setRecords((current) => [...current, entry])
                  toastManager.close(toastId)
                },
              },
              description: entry.title,
              title: 'Compromisso cancelado',
            })
          }}
          onCreate={(created) => setSlot(created ?? 'toolbar')}
          onPeriodChange={(period) =>
            setView((current) => ({ ...current, period }))
          }
          onReschedule={async (change) => {
            await wait(agendaLatency.save)
            const refusal = rescheduleRefusal(records, change)
            if (refusal) {
              toastManager.add({
                description: refusal,
                title: 'Não foi possível reagendar',
                type: 'error',
              })
              return false
            }
            setRecords((current) =>
              current.map((entry) =>
                entry.id === change.entry.id
                  ? {
                      ...entry,
                      allDay: change.allDay,
                      end: change.end,
                      start: change.start,
                    }
                  : entry,
              ),
            )
            toastManager.add({
              description: change.entry.title,
              title: 'Reagendado',
            })
            return true
          }}
          pending={loaded !== view}
          period={view.period}
        />
        <RecordDialog1
          key={slot === null || slot === 'toolbar' ? String(slot) : slot.start}
          labels={{ titleAncestor: 'Agenda' }}
          onCreate={async (values) => {
            await wait(agendaLatency.save)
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
            agendaTimeZone,
          )}
          timeZone={agendaTimeZone}
        />
      </ToastProvider>
    )
  },
}

export const PeriodNavigation: Story = {
  render: function Render(args) {
    const [period, setPeriod] = useState<AgendaPeriod>('week')
    const [anchor, setAnchor] = useState(agendaAnchor)
    const range = agendaWindow(anchor, period, agendaTimeZone)
    return (
      <Agenda
        {...args}
        anchor={anchor}
        entries={entriesBetween(entries, range.from, range.to)}
        onAnchorChange={setAnchor}
        onPeriodChange={setPeriod}
        period={period}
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
          name: 'Nova reunião',
        })
        await userEvent.type(
          within(dialog).getByRole('textbox', { name: 'Título' }),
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
  args: { mode: 'list' },
  name: 'Cancel offers undo',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = 'Ligação com o contador'
    await userEvent.click(
      await canvas.findByRole('button', { name: `Cancelar ${title}` }),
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

export const DeadlinesHaveNoDragHandle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('button', {
        name: 'Mover Atualizar planilha de custos',
      }),
    ).toBeInTheDocument()
    await expect(
      canvas.queryByRole('button', {
        name: 'Mover Pagar fatura do fornecedor de TI',
      }),
    ).toBeNull()
    await expect(
      canvas.queryByRole('button', {
        name: 'Mover Entrega da declaração anual',
      }),
    ).toBeNull()
  },
}

const [firstEntry] = entriesBetween(entries, from, to)

export const ReloadingList: Story = {
  parameters: { a11y: reloadingA11y },
  args: { mode: 'list', pending: true },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstEntry.title,
      'Carregando compromissos',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CalendarIgnoresReloading: Story = {
  args: { pending: true },
  play: async ({ canvasElement }) => {
    const region = canvasElement.querySelector(
      '[data-slot="collection-layout-reloading"]',
    )
    await expect(region).not.toHaveAttribute('aria-busy')
    await expect(region).not.toHaveClass('opacity-60')
    await expectNoReloadingAnnouncement(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}
