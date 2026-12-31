import {
  FileTextIcon,
  GitBranchIcon,
  ListPlusIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import type {
  FlowConnection,
  FlowLogEntry,
  FlowStep,
  FlowStepStats,
  FlowStepType,
} from '@tc96/patterns'
import type { ReactNode } from 'react'
import {
  gmailLogo,
  googleCalendarLogo,
  mongodbLogo,
  mysqlLogo,
  postgresqlLogo,
  slackLogo,
  supabaseLogo,
  whatsappLogo,
} from './logos.ts'

export const leadRoutingStepTypes: FlowStepType[] = [
  {
    group: 'Gatilhos',
    description: 'Começa quando alguém envia o formulário',
    id: 'form',
    kind: 'trigger',
    label: 'Formulário enviado',
  },
  {
    group: 'Fluxo',
    description: 'Desvia o fluxo em dois caminhos',
    id: 'condition',
    kind: 'condition',
    label: 'Condição',
  },
  {
    group: 'Dados',
    description: 'Cria o contato no CRM',
    id: 'crm',
    kind: 'action',
    label: 'Criar contato',
  },
  {
    group: 'Dados',
    description: 'Põe o contato em uma lista',
    id: 'list',
    kind: 'action',
    label: 'Adicionar à lista',
  },
  {
    group: 'Comunicação',
    description: 'Avisa um canal do time',
    id: 'slack',
    kind: 'action',
    label: 'Mensagem no Slack',
  },
  {
    group: 'Comunicação',
    description: 'Abre um canal para o assunto',
    id: 'slack-channel',
    kind: 'action',
    label: 'Criar canal no Slack',
  },
  {
    group: 'Comunicação',
    description: 'Responde ao contato na conversa',
    id: 'whatsapp',
    kind: 'action',
    label: 'Mensagem no WhatsApp',
  },
  {
    group: 'Comunicação',
    description: 'Envia um modelo aprovado',
    id: 'whatsapp-template',
    kind: 'action',
    label: 'Modelo do WhatsApp',
  },
  {
    group: 'Comunicação',
    description: 'Envia um modelo pelo Gmail',
    id: 'email',
    kind: 'action',
    label: 'Enviar e-mail',
  },
  {
    group: 'Comunicação',
    description: 'Deixa o e-mail pronto no Gmail',
    id: 'email-draft',
    kind: 'action',
    label: 'Criar rascunho',
  },
  {
    group: 'Database',
    description: 'Lê linhas de uma tabela',
    id: 'postgresql',
    kind: 'action',
    label: 'Consultar PostgreSQL',
  },
  {
    group: 'Database',
    description: 'Lê linhas de uma tabela',
    id: 'mysql',
    kind: 'action',
    label: 'Consultar MySQL',
  },
  {
    group: 'Database',
    description: 'Lê documentos de uma coleção',
    id: 'mongodb',
    kind: 'action',
    label: 'Buscar no MongoDB',
  },
  {
    group: 'Database',
    description: 'Insere ou atualiza uma linha',
    id: 'supabase',
    kind: 'action',
    label: 'Gravar no Supabase',
  },
  {
    group: 'Agenda',
    description: 'Marca um horário no Google Agenda',
    id: 'calendar',
    kind: 'action',
    label: 'Agendar reunião',
  },
  {
    group: 'Agenda',
    description: 'Lê a agenda do responsável',
    id: 'calendar-free',
    kind: 'action',
    label: 'Buscar horário livre',
  },
]

export const leadRoutingIcons: Record<string, ReactNode> = {
  condition: <GitBranchIcon aria-hidden="true" />,
  crm: <UserPlusIcon aria-hidden="true" />,
  calendar: (
    <img alt="" className="size-4" draggable={false} src={googleCalendarLogo} />
  ),
  'calendar-free': (
    <img alt="" className="size-4" draggable={false} src={googleCalendarLogo} />
  ),
  email: <img alt="" className="size-4" draggable={false} src={gmailLogo} />,
  'email-draft': (
    <img alt="" className="size-4" draggable={false} src={gmailLogo} />
  ),
  form: <FileTextIcon aria-hidden="true" />,
  list: <ListPlusIcon aria-hidden="true" />,
  mongodb: (
    <img alt="" className="size-4" draggable={false} src={mongodbLogo} />
  ),
  mysql: (
    <img
      alt=""
      className="size-4 invert dark:invert-0"
      draggable={false}
      src={mysqlLogo}
    />
  ),
  postgresql: (
    <img alt="" className="size-4" draggable={false} src={postgresqlLogo} />
  ),
  slack: <img alt="" className="size-4" draggable={false} src={slackLogo} />,
  'slack-channel': (
    <img alt="" className="size-4" draggable={false} src={slackLogo} />
  ),
  supabase: (
    <img alt="" className="size-4" draggable={false} src={supabaseLogo} />
  ),
  whatsapp: (
    <img alt="" className="size-4" draggable={false} src={whatsappLogo} />
  ),
  'whatsapp-template': (
    <img alt="" className="size-4" draggable={false} src={whatsappLogo} />
  ),
}

export const leadRoutingOwners = [
  { id: 'marina', name: 'Marina Costa' },
  { id: 'rafael', name: 'Rafael Lima' },
]

const marina = { name: 'Marina Costa' }
const rafael = { name: 'Rafael Lima' }

export const leadRoutingSteps: FlowStep[] = [
  {
    description: 'Webhook do site',
    id: 'form',
    name: 'Novo lead',
    owner: marina,
    position: { x: 0, y: 120 },
    run: { durationMs: 200, status: 'success' },
    type: 'form',
  },
  {
    description: 'Orçamento acima de R$ 5 mil',
    id: 'qualified',
    name: 'Lead qualificado?',
    owner: marina,
    position: { x: 320, y: 120 },
    run: { durationMs: 40, status: 'success' },
    type: 'condition',
  },
  {
    description: 'Cria o contato com o estágio Novo',
    id: 'crm',
    name: 'Criar contato no CRM',
    owner: rafael,
    position: { x: 640, y: 0 },
    run: { durationMs: 1200, status: 'success' },
    type: 'crm',
  },
  {
    description: 'Canal #vendas',
    id: 'slack',
    name: 'Avisar o time de vendas',
    owner: rafael,
    position: { x: 960, y: 0 },
    run: { durationMs: 800, status: 'success' },
    type: 'slack',
  },
  {
    description: 'Modelo de boas-vindas',
    id: 'welcome',
    name: 'Enviar boas-vindas',
    owner: rafael,
    position: { x: 1280, y: 0 },
    run: { durationMs: 600, status: 'success' },
    type: 'email',
  },
  {
    description: 'Lista de nutrição',
    id: 'newsletter',
    name: 'Adicionar à newsletter',
    owner: marina,
    position: { x: 640, y: 240 },
    run: { status: 'skipped' },
    type: 'list',
  },
]

export const leadRoutingConnections: FlowConnection[] = [
  { id: 'form-qualified', source: 'form', target: 'qualified', taken: true },
  {
    id: 'qualified-crm',
    label: 'Verdadeiro',
    source: 'qualified',
    target: 'crm',
    taken: true,
  },
  { id: 'crm-slack', source: 'crm', target: 'slack', taken: true },
  { id: 'slack-welcome', source: 'slack', target: 'welcome', taken: true },
  {
    id: 'qualified-newsletter',
    label: 'Falso',
    source: 'qualified',
    target: 'newsletter',
  },
]

export const leadRoutingLogs: FlowLogEntry[] = [
  {
    description: 'Aprovado: lead recebido do formulário',
    id: 'log-1',
    sequence: 1,
    status: 'success',
    stepId: 'form',
    stepName: 'Novo lead',
  },
  {
    description: 'Aprovado: orçamento de R$ 8.000',
    id: 'log-2',
    sequence: 2,
    status: 'success',
    stepId: 'qualified',
    stepName: 'Lead qualificado?',
  },
  {
    description: 'Aprovado: contato criado',
    id: 'log-3',
    sequence: 3,
    status: 'success',
    stepId: 'crm',
    stepName: 'Criar contato no CRM',
  },
]

export const leadRoutingStats: Record<string, FlowStepStats> = {
  form: { completed: 8, entered: 8 },
  qualified: { completed: 8, entered: 8 },
  crm: { completed: 6, entered: 6 },
  slack: { completed: 5, entered: 6 },
}
