import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroup,
  RecordGroupItem,
  type RecordStatus,
  RecordStatusItem,
  RecordStatusList,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useEffect, useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { RecordStatusListCanvas } from './status-list-canvas.tsx'
import {
  type RecordStatusListControls,
  recordStatusListControlArgs,
  recordStatusListControlArgTypes,
} from './status-list-controls.ts'
import { ComposedRecordStatusList } from './status-list-layouts.tsx'

const meta = {
  component: RecordStatusList,
  subcomponents: { RecordStatusItem },
  title: 'Patterns/StatusList',
} satisfies Meta<typeof RecordStatusList>

export default meta

export const Default: StoryObj<RecordStatusListControls> = {
  args: {
    action: false,
    announcement: 'DataJud respondeu: ação e objeto',
    detail: 'buscando ação e objeto',
    label: 'Fontes consultadas',
    status: 'running',
    title: 'DataJud',
  },
  argTypes: recordStatusListControlArgTypes,
  decorators: [RecordStatusListCanvas],
  render: ({ action, announcement, detail, label, status, title }) => (
    <RecordStatusList label={label}>
      <RecordStatusItem
        detail="3 publicações, 2 partes, tribunal e vara"
        status="done"
        title="DJEN"
      />
      <RecordStatusItem
        action={
          action ? (
            <Button size="sm" variant="outline">
              Tentar de novo
            </Button>
          ) : undefined
        }
        announcement={announcement}
        detail={detail}
        status={status}
        title={title}
      />
      <RecordStatusItem
        detail="sem consulta direta para o TJSP"
        status="skipped"
        title="Tribunal"
      />
    </RecordStatusList>
  ),
}

interface BehaviorArgs {
  onAction: () => void
}

const announcerOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector(
    '[data-slot="record-status-list-announcer"]',
  ) as HTMLElement

function LookupHarness() {
  const [status, setStatus] = useState<RecordStatus>('running')
  const [seconds, setSeconds] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <RecordStatusList label="Fontes consultadas">
        <RecordStatusItem
          announcement={
            status === 'done'
              ? 'DataJud respondeu: ação e objeto'
              : 'DataJud não respondeu'
          }
          detail={
            status === 'running'
              ? `buscando ação e objeto · há ${seconds} s`
              : 'ação e objeto'
          }
          status={status}
          title="DataJud"
        />
      </RecordStatusList>
      <div className="flex gap-2">
        <Button
          onClick={() => setSeconds((value) => value + 10)}
          size="sm"
          variant="outline"
        >
          Passar 10 s
        </Button>
        <Button onClick={() => setStatus('done')} size="sm" variant="outline">
          Responder
        </Button>
      </div>
    </div>
  )
}

export const ReadsOnlyStatusChanges: StoryObj = {
  decorators: [RecordStatusListCanvas],
  tags: ['!dev', '!autodocs'],
  name: 'Reads the announcement only when the status changes',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const announcer = announcerOf(canvasElement)
    await expect(announcer).toHaveAttribute('aria-live', 'polite')
    await expect(announcer).toHaveTextContent('')
    await userEvent.click(canvas.getByRole('button', { name: 'Passar 10 s' }))
    await expect(canvas.getByText(/há 10 s/)).toBeVisible()
    await expect(announcer).toHaveTextContent('')
    await userEvent.click(canvas.getByRole('button', { name: 'Responder' }))
    await expect(announcer).toHaveTextContent(
      'DataJud respondeu: ação e objeto',
    )
  },
  render: () => <LookupHarness />,
}

export const NamedListWithDecorativeIcons: StoryObj<RecordStatusListControls> =
  {
    args: { ...recordStatusListControlArgs, status: 'failed' },
    render: (args) => <ComposedRecordStatusList {...args} />,
    decorators: [RecordStatusListCanvas],
    tags: ['!dev', '!autodocs'],
    name: 'Names the list and hides the status icons',
    play: async ({ canvasElement }) => {
      const list = within(canvasElement).getByRole('list', {
        name: recordStatusListControlArgs.label,
      })
      const items = within(list).getAllByRole('listitem')
      await expect(items.map((item) => item.dataset.status)).toEqual([
        'done',
        'failed',
        'skipped',
      ])
      for (const icon of list.querySelectorAll(
        '[data-slot="record-status-item-icon"]',
      ))
        await expect(icon).toHaveAttribute('aria-hidden', 'true')
    },
  }

export const ShowsEachStatusOnItsRow: StoryObj = {
  decorators: [RecordStatusListCanvas],
  tags: ['!dev', '!autodocs'],
  name: 'Shows each status on its own row',
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', {
      name: 'Fontes consultadas',
    })
    await expect(
      within(list)
        .getAllByRole('listitem')
        .map((item) => item.dataset.status),
    ).toEqual(['pending', 'running', 'done', 'skipped', 'failed'])
  },
  render: () => (
    <RecordStatusList label="Fontes consultadas">
      {(['pending', 'running', 'done', 'skipped', 'failed'] as const).map(
        (status) => (
          <RecordStatusItem
            detail={status}
            key={status}
            status={status}
            title={status}
          />
        ),
      )}
    </RecordStatusList>
  ),
}

export const RunsTheItemAction: StoryObj<BehaviorArgs> = {
  args: { onAction: fn() },
  decorators: [RecordStatusListCanvas],
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <ComposedRecordStatusList
      {...recordStatusListControlArgs}
      action
      detail="não respondeu"
      onAction={onAction}
      status="failed"
    />
  ),
  name: 'Runs the action of a failed item',
  play: async ({ args, canvasElement }) => {
    const item = canvasElement.querySelector(
      '[data-status="failed"]',
    ) as HTMLElement
    await userEvent.click(
      within(item).getByRole('button', { name: 'Tentar de novo' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
  },
}

export const Anatomy: StoryObj = {
  decorators: [RecordStatusListCanvas],
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(
      [...canvasElement.querySelectorAll('[data-slot^="record-status-"]')].map(
        (node) => node.getAttribute('data-slot'),
      ),
    ).toEqual([
      'record-status-list',
      'record-status-item',
      'record-status-item-icon',
      'record-status-item-title',
      'record-status-item-detail',
      'record-status-item-action',
      'record-status-list-announcer',
    ])
  },
  render: () => (
    <RecordStatusList label="Anatomy">
      <RecordStatusItem
        action={<Slot name="action" />}
        detail={<Slot name="detail" />}
        status="running"
        title={<Slot name="title" />}
      />
    </RecordStatusList>
  ),
}

interface NextStepsArgs {
  onApply: (source: string) => void
  onOpen: (task: string) => void
  onRetry: (task: string) => void
}

const tasks = [
  { action: 'Abrir', id: 'read', title: 'Ler as 3 publicações' },
  { action: 'Novo prazo', id: 'deadline', title: 'Criar o primeiro prazo' },
] as const

export const NextSteps: StoryObj<NextStepsArgs> = {
  tags: ['!autodocs'],
  args: { onApply: fn(), onOpen: fn(), onRetry: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('list', { name: 'Andamento do cadastro' })
    await expect(
      within(list).getByText(
        'Ação: Procedimento Comum Cível · Objeto: Contratos bancários',
      ),
    ).toBeVisible()
    await userEvent.click(
      within(list).getByRole('button', { name: 'Aplicar DataJud' }),
    )
    await expect(args.onApply).toHaveBeenCalledWith('datajud')
    await waitFor(() =>
      expect(
        canvasElement.querySelector(
          '[data-slot="record-status-list-announcer"]',
        ),
      ).toHaveTextContent('DataJud aplicado'),
    )
  },
  render: function NextSteps({ onApply, onOpen, onRetry }) {
    const [applied, setApplied] = useState(false)
    const [monitor, setMonitor] = useState<RecordStatus>('failed')

    return (
      <div className="flex w-[34rem] max-w-full flex-col gap-4">
        <RecordGroup collapsible={false} title="Próximos passos" variant="card">
          <div className="flex flex-col gap-3">
            <RecordStatusList label="Andamento do cadastro">
              <RecordStatusItem
                detail="3 publicações e 2 partes aplicadas"
                status="done"
                title="DJEN"
              />
              <RecordStatusItem
                action={
                  applied ? undefined : (
                    <Button
                      onClick={() => {
                        onApply('datajud')
                        setApplied(true)
                      }}
                      size="sm"
                      variant="outline"
                    >
                      Aplicar DataJud
                    </Button>
                  )
                }
                announcement="DataJud aplicado"
                detail="Ação: Procedimento Comum Cível · Objeto: Contratos bancários"
                status={applied ? 'done' : 'pending'}
                title="DataJud"
              />
              <RecordStatusItem
                action={
                  monitor === 'failed' ? (
                    <Button
                      onClick={() => {
                        onRetry('monitor')
                        setMonitor('running')
                        setTimeout(() => setMonitor('done'), 1200)
                      }}
                      size="sm"
                      variant="outline"
                    >
                      Tentar de novo
                    </Button>
                  ) : undefined
                }
                announcement={
                  monitor === 'done'
                    ? 'Monitoramento ligado'
                    : 'Ligando o monitoramento'
                }
                detail={
                  monitor === 'failed'
                    ? 'não foi ligado'
                    : monitor === 'running'
                      ? 'ligando'
                      : 'ligado no TJSP'
                }
                status={monitor}
                title="Monitoramento"
              />
            </RecordStatusList>
            <div>
              {tasks.map((task) => (
                <RecordGroupItem
                  key={task.id}
                  title={task.title}
                  trailing={
                    <Button
                      onClick={() => onOpen(task.id)}
                      size="sm"
                      variant="outline"
                    >
                      {task.action}
                    </Button>
                  }
                />
              ))}
            </div>
          </div>
        </RecordGroup>
      </div>
    )
  },
}

const importRows = [
  { id: '9990011-96.2025.8.26.9999', result: 'done' },
  { id: '9990012-81.2025.8.26.9999', result: 'done' },
  { id: '9990013-66.2025.8.26.9999', result: 'failed' },
] as const

interface ImportArgs {
  onOpen: (number: string) => void
  onRetry: (number: string) => void
}

export const ImportProgress: StoryObj<ImportArgs> = {
  tags: ['!autodocs'],
  args: { onOpen: fn(), onRetry: fn() },
  play: async ({ args, canvasElement }) => {
    const list = within(canvasElement).getByRole('list', {
      name: 'Importação dos processos',
    })
    const failed = await within(list).findByRole('button', {
      name: 'Tentar de novo',
    })
    await expect(list.querySelectorAll('[data-status="done"]')).toHaveLength(2)
    await userEvent.click(failed)
    await expect(args.onRetry).toHaveBeenCalledWith(importRows[2].id)
  },
  render: function ImportProgress({ onOpen, onRetry }) {
    const [settled, setSettled] = useState(0)
    const [retried, setRetried] = useState(false)

    useEffect(() => {
      if (settled >= importRows.length) return
      const timer = setTimeout(() => setSettled((count) => count + 1), 300)
      return () => clearTimeout(timer)
    }, [settled])

    const statusOf = (index: number): RecordStatus => {
      if (index > settled) return 'pending'
      if (index === settled) return 'running'
      const result = importRows[index]?.result ?? 'done'
      return result === 'failed' && retried ? 'running' : result
    }

    return (
      <div className="w-[34rem] max-w-full">
        <RecordStatusList label="Importação dos processos">
          {importRows.map((row, index) => {
            const status = statusOf(index)
            return (
              <RecordStatusItem
                action={
                  status === 'done' ? (
                    <Button
                      onClick={() => onOpen(row.id)}
                      size="sm"
                      variant="outline"
                    >
                      Abrir
                    </Button>
                  ) : status === 'failed' ? (
                    <Button
                      onClick={() => {
                        onRetry(row.id)
                        setRetried(true)
                      }}
                      size="sm"
                      variant="outline"
                    >
                      Tentar de novo
                    </Button>
                  ) : undefined
                }
                announcement={
                  status === 'failed'
                    ? `${row.id}: DJEN não respondeu`
                    : `${row.id} importado`
                }
                detail={
                  {
                    done: 'importado',
                    failed: 'DJEN não respondeu',
                    pending: 'na fila',
                    running: 'importando',
                    skipped: 'já no escritório',
                  }[status]
                }
                key={row.id}
                status={status}
                title={<span className="tabular-nums">{row.id}</span>}
              />
            )
          })}
        </RecordStatusList>
      </div>
    )
  },
}
