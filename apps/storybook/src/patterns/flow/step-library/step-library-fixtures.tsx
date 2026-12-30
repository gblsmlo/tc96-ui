import type { Decorator } from '@storybook/react-vite'
import {
  type FlowRunSummary,
  type FlowStepLibraryProps,
  type FlowStepType,
  groupStepTypes,
} from '@tc96/patterns'

export const stepLibraryControls = {
  include: [
    'layout',
    'collapsed',
    'disabled',
    'loading',
  ] satisfies (keyof FlowStepLibraryProps)[],
}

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

export const workflowStepGroups = groupStepTypes(workflowStepTypes)

export const failedRun: FlowRunSummary = {
  completed: 2,
  id: 'run-1042',
  note: 'Enviar e-mail falhou: caixa de entrada cheia',
  status: 'failed',
  total: 5,
}

export const passedRun: FlowRunSummary = {
  completed: 5,
  id: 'run-1041',
  status: 'success',
  total: 5,
}

export const notRunRun: FlowRunSummary = {
  completed: 0,
  status: 'not-run',
  total: 5,
}

export const fullScreen = {
  docs: { story: { height: '48rem', inline: false } },
  layout: 'fullscreen',
} as const

export const EditorFrame: Decorator = (Story) => (
  <div className="flex h-dvh w-full overflow-hidden">
    <Story />
  </div>
)
