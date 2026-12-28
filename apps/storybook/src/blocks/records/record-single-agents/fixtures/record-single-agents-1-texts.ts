import {
  type RecordSingleAgents1Labels,
  recordSingleAgents1Schemas,
} from '@tc96/blocks/records/record-single-agents/record-single-agents-1'
import { toPtBr } from '../../../../config/translate.ts'
import { emptyValueLabels, stateLabels } from '../../../../config/vocabulary.ts'
import { recordSingleLabels } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleAgents1SchemasPtBr = toPtBr(
  recordSingleAgents1Schemas,
  {
    'Add app': 'Adicionar aplicativo',
    'Add MCP server': 'Adicionar servidor MCP',
    'Add skill': 'Adicionar skill',
    'activity.labels.entryActions': 'Ações',
    Apps: 'Aplicativos',
    Concurrency: 'Em paralelo',
    Conversation: 'Conversa',
    'Conversation starters': 'Sugestões de conversa',
    Details: 'Detalhes',
    Event: 'Evento',
    Execution: 'Execução',
    Failed: stateLabels.failed,
    Idle: stateLabels.idle,
    'Loading apps': 'Carregando aplicativos',
    'Loading conversation starters': 'Carregando sugestões de conversa',
    'Loading details': 'Carregando detalhes',
    'Loading execution': 'Carregando execução',
    'Loading MCP servers': 'Carregando servidores MCP',
    'Loading skills': 'Carregando skills',
    'MCP servers': 'Servidores MCP',
    Model: 'Modelo',
    'No apps yet': 'Nenhum aplicativo ainda',
    'No conversation starters yet': 'Nenhuma sugestão de conversa ainda',
    'No MCP servers yet': 'Nenhum servidor MCP ainda',
    'No runs yet': 'Nenhuma execução ainda',
    'No skills yet': 'Nenhuma skill ainda',
    'No team': emptyValueLabels.display('Equipe'),
    Paused: stateLabels.paused,
    'Recent runs': 'Execuções recentes',
    Running: stateLabels.running,
    Schedule: 'Agendamento',
    Team: 'Equipe',
  },
)

export const recordSingleAgents1Labels: RecordSingleAgents1Labels = {
  ...recordSingleLabels,
  edit: 'Editar',
  errorTitle: 'Não foi possível carregar o agente',
  loading: 'Carregando agente',
  moreActions: 'Mais ações',
  openRun: 'Abrir execução',
  runStarted: 'iniciou',
  startConversation: 'Iniciar conversa',
}
