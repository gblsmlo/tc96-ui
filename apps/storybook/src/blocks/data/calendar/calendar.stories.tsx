import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Calendar1,
  type Calendar1Props,
  type CalendarPeriod,
  calendarWindow,
} from '@tc96/blocks/data/calendar/calendar-1'
import { useState } from 'react'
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
import { calendarResource } from './fixtures/calendar-api.ts'
import { CalendarScreen } from './fixtures/calendar-screen.tsx'
import { freshStory, storedStory } from '../shared/stored-story.ts'
import { calendar1DefinitionPtBr } from './fixtures/calendar-1-definition-texts.ts'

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
  ...storedStory(calendarResource),
  name: 'Calendar1',
  render: (args) => <CalendarScreen {...args} />,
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
  ...freshStory(calendarResource),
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
}

export const CancelOffersUndo: Story = {
  ...Default,
  ...freshStory(calendarResource, { layout: 'list' }),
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
}
