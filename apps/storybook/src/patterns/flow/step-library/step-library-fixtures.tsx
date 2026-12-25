import type { Decorator } from '@storybook/react-vite'
import {
  FlowRunCard,
  type FlowRunSummary,
  FlowStepLibrary,
  type FlowStepLibraryProps,
  type FlowStepType,
  groupStepTypes,
} from '@tc96/patterns'
import {
  flowRunCardPtBr,
  flowStepLibraryPtBr,
} from '../../../vocabulary/pt-br/patterns/flow.ts'

const workflowStepTypes: FlowStepType[] = [
  {
    description: 'Envia um e-mail ao contato',
    group: 'Mensagens',
    id: 'send-email',
    kind: 'action',
    label: 'Enviar e-mail',
  },
  {
    description: 'Envia uma mensagem de WhatsApp',
    group: 'Mensagens',
    id: 'send-whatsapp',
    kind: 'action',
    label: 'Enviar WhatsApp',
  },
  {
    description: 'Lê um registro do cadastro',
    group: 'Dados',
    id: 'read-record',
    kind: 'trigger',
    label: 'Ler registro',
  },
  {
    description: 'Grava os campos no cadastro',
    group: 'Dados',
    id: 'update-record',
    kind: 'action',
    label: 'Atualizar registro',
  },
  {
    description: 'Espera um tempo antes do próximo passo',
    group: 'Esperas',
    id: 'wait-duration',
    kind: 'action',
    label: 'Esperar por tempo',
  },
  {
    description: 'Espera até um dia e hora',
    group: 'Esperas',
    id: 'wait-until',
    kind: 'action',
    label: 'Esperar até data',
  },
  {
    description: 'Desvia o fluxo conforme uma condição',
    group: 'Controle de fluxo',
    id: 'condition',
    kind: 'condition',
    label: 'Condição',
  },
]

const failedRun: FlowRunSummary = {
  completed: 2,
  id: 'run-1042',
  note: 'Enviar e-mail falhou: caixa de entrada cheia',
  status: 'failed',
  total: 5,
}

const passedRun: FlowRunSummary = {
  completed: 5,
  id: 'run-1041',
  status: 'success',
  total: 5,
}

const notRunRun: FlowRunSummary = {
  completed: 0,
  status: 'not-run',
  total: 5,
}

const runs = {
  failed: failedRun,
  'not-run': notRunRun,
  success: passedRun,
}

export interface StepLibraryStoryArgs {
  collapsed: boolean
  disabled: boolean
  empty: boolean
  layout?: FlowStepLibraryProps['layout']
  loading: boolean
  onAdd?: FlowStepLibraryProps['onAdd']
  run: keyof typeof runs
  runCard: boolean
  title: string
}

export const stepLibraryArgs: StepLibraryStoryArgs = {
  collapsed: false,
  disabled: false,
  empty: false,
  loading: false,
  run: 'failed',
  runCard: true,
  title: flowStepLibraryPtBr.labels.title,
}

export const stepLibraryArgTypes = {
  layout: { control: 'inline-radio', options: ['grid', 'list'] },
  run: { control: 'inline-radio', options: Object.keys(runs) },
} as const

export const fullScreen = {
  docs: { story: { height: '48rem', inline: false } },
  layout: 'fullscreen',
} as const

export const EditorFrame: Decorator = (Story) => (
  <div className="flex h-dvh w-full overflow-hidden">
    <Story />
  </div>
)

export const ComposedStepLibrary = ({
  collapsed,
  disabled,
  empty,
  layout,
  loading,
  onAdd = () => {},
  run,
  runCard,
  title,
}: Readonly<StepLibraryStoryArgs>) => (
  <FlowStepLibrary
    collapsed={collapsed}
    disabled={disabled}
    groups={empty ? [] : groupStepTypes(workflowStepTypes)}
    labels={{ ...flowStepLibraryPtBr.labels, title }}
    layout={layout}
    loading={loading}
    onAdd={onAdd}
  >
    {runCard ? <FlowRunCard {...flowRunCardPtBr} run={runs[run]} /> : null}
  </FlowStepLibrary>
)
