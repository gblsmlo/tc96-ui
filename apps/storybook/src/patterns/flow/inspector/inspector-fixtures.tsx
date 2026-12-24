import { EnvelopeSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  FlowInspector,
  type FlowInspectorDetail,
  FlowInspectorDetails,
  FlowInspectorLogs,
  type FlowInspectorProps,
  FlowInspectorStatus,
  type FlowInspectorTab,
  type FlowLogEntry,
  type FlowLogFilter,
  type FlowRunStatus,
  type FlowStepStats,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { flowInspectorPtBr } from '../../../vocabulary/pt-br/patterns/flow.ts'
import { propertyLabels } from '../../../vocabulary/pt-br/vocabulary.ts'

export interface FlowInspectorStoryArgs {
  badge: string
  footer: boolean
  headerActions: boolean
  icon: boolean
  logsEmpty: boolean
  open: boolean
  runStatus: FlowRunStatus
  tab: FlowInspectorTab
  tabsDisabled: boolean
  title: string
  unconnected: boolean
  width: string
}

export const flowInspectorArgs: FlowInspectorStoryArgs = {
  badge: 'Visualizando',
  footer: true,
  headerActions: true,
  icon: true,
  logsEmpty: false,
  open: true,
  runStatus: 'failed',
  tab: 'build',
  tabsDisabled: false,
  title: 'Enviar cobrança',
  unconnected: false,
  width: '24rem',
}

export const flowInspectorArgTypes = {
  runStatus: {
    control: 'select',
    options: ['failed', 'success', 'running', 'skipped', 'idle', 'not-run'],
  },
  tab: { control: 'inline-radio', options: ['build', 'status', 'logs'] },
} as const

export const InspectorFrame: Decorator = (Story) => (
  <div className="flex h-160 justify-end overflow-hidden rounded-lg border">
    <Story />
  </div>
)

export const desktop = { viewport: { isRotated: false, value: 'desktop' } }

export const mobile = { viewport: { isRotated: false, value: 'mobile2' } }
const stepDetails: FlowInspectorDetail[] = [
  { id: 'type', label: propertyLabels.type, value: 'Enviar e-mail' },
  { id: 'name', label: 'Nome', value: 'Enviar cobrança' },
  {
    id: 'description',
    label: 'Descrição',
    value:
      'Envia ao cliente um e-mail com o link de pagamento e o resumo das faturas em aberto, e tenta de novo depois de uma hora se o provedor recusar a entrega.',
  },
  { id: 'owner', label: propertyLabels.owner, owner: { name: 'Ana Souza' } },
  { id: 'inputs', label: 'Entradas', value: '1 passo' },
  { id: 'outputs', label: 'Saídas', value: '2 passos' },
]

const lastRun = {
  durationMs: 1800,
  runId: 'run_8f21',
}

const testRunStats: FlowStepStats = { completed: 6, entered: 8 }

const logEntries: FlowLogEntry[] = [
  {
    description: 'Passed: 1.842 tokens, USD 0,031',
    id: 'log-1',
    sequence: 1,
    status: 'success',
    stepId: 'model',
    stepName: 'Claude',
  },
  {
    description: 'Falhou: caixa de entrada inválida',
    id: 'log-2',
    sequence: 2,
    status: 'failed',
    stepId: 'send-email',
    stepName: 'Enviar e-mail',
  },
  {
    description: 'Branch not taken',
    id: 'log-3',
    sequence: 3,
    status: 'skipped',
    stepId: 'slack',
    stepName: 'Avisar no Slack',
  },
]

type ConsumerHandledProps = 'onClose' | 'onTabChange' | 'open' | 'tab'

interface StatefulInspectorProps extends Omit<
  FlowInspectorProps,
  ConsumerHandledProps
> {
  initialOpen?: boolean
  initialTab?: FlowInspectorTab
  onClose?: () => void
  onTabChange?: (tab: FlowInspectorTab) => void
}

export const StatefulInspector = ({
  initialOpen = true,
  initialTab = 'build',
  onClose,
  onTabChange,
  ...props
}: Readonly<StatefulInspectorProps>) => {
  const [open, setOpen] = useState(initialOpen)
  const [tab, setTab] = useState(initialTab)
  return (
    <>
      {open ? null : (
        <div className="flex flex-1 items-center justify-center">
          <Button onClick={() => setOpen(true)} variant="outline">
            Ver passo
          </Button>
        </div>
      )}
      <FlowInspector
        {...flowInspectorPtBr}
        {...props}
        onClose={() => {
          onClose?.()
          setOpen(false)
        }}
        onTabChange={(next) => {
          onTabChange?.(next)
          setTab(next)
        }}
        open={open}
        tab={tab}
      />
    </>
  )
}

const LogsPanel = ({ empty }: Readonly<{ empty: boolean }>) => {
  const [filter, setFilter] = useState<FlowLogFilter>('all')
  const entries = empty ? [] : logEntries
  return (
    <FlowInspectorLogs
      {...flowInspectorPtBr}
      emptyActionLabel="Executar uma vez"
      entries={
        filter === 'all'
          ? entries
          : entries.filter((entry) => entry.stepId === 'send-email')
      }
      filter={filter}
      onEmptyAction={() => {}}
      onFilterChange={setFilter}
    />
  )
}

const DeleteStepButton = () => (
  <Button aria-label="Excluir passo" size="icon-sm" variant="ghost">
    <TrashIcon aria-hidden="true" />
  </Button>
)

export const ComposedInspector = ({
  badge,
  footer,
  headerActions,
  icon,
  logsEmpty,
  open,
  runStatus,
  tab,
  tabsDisabled,
  title,
  unconnected,
  width,
}: Readonly<FlowInspectorStoryArgs>) => (
  <StatefulInspector
    badge={badge || undefined}
    build={<FlowInspectorDetails {...flowInspectorPtBr} items={stepDetails} />}
    disabledTabs={tabsDisabled ? ['status', 'logs'] : undefined}
    headerActions={headerActions ? <DeleteStepButton /> : undefined}
    icon={icon ? <EnvelopeSimpleIcon aria-hidden="true" /> : undefined}
    initialOpen={open}
    initialTab={tab}
    key={[open, tab].join()}
    logs={<LogsPanel empty={logsEmpty} />}
    status={
      <FlowInspectorStatus
        {...flowInspectorPtBr}
        {...lastRun}
        stats={testRunStats}
        status={runStatus}
      />
    }
    title={title}
    unconnected={unconnected}
    width={width || undefined}
  >
    {footer ? (
      <>
        <Button variant="outline">Editar passo</Button>
        <Button>Próximo passo</Button>
      </>
    ) : null}
  </StatefulInspector>
)
