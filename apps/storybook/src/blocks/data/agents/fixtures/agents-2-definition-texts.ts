import { agents2Definition } from '@tc96/blocks/data/agents/agents-2/agents-2-definition'
import { toPtBr } from '../../../../config/translate.ts'
import { propertyLabels, stateLabels } from '../../../../config/vocabulary.ts'

export const agents2DefinitionPtBr = toPtBr(agents2Definition, {
  Agent: 'Agente',
  'Agent controls': 'Controles dos agentes',
  'Agents pagination': 'Paginação dos agentes',
  'Could not load your agents': 'Não foi possível carregar seus agentes',
  'Created by me': 'Criados por mim',
  Failed: stateLabels.failed,
  Idle: stateLabels.idle,
  'Last conversation': 'Última conversa',
  'Last conversation on {date}': 'Última conversa em {date}',
  'Loading your agents': 'Carregando seus agentes',
  Model: 'Modelo',
  'My agents': 'Meus agentes',
  'No agents here.': 'Nenhum agente aqui.',
  'No agents match these filters.': 'Nenhum agente com esses filtros.',
  'No conversations yet': 'Nenhuma conversa',
  'Open agent {label}': 'Abrir agente {label}',
  Paused: stateLabels.paused,
  'Pin {label}': 'Fixar {label}',
  Running: stateLabels.running,
  'Shared by {name}': 'Compartilhado por {name}',
  'Shared with me': 'Compartilhados comigo',
  'Start conversation': 'Iniciar conversa',
  'Start conversation with {label}': 'Iniciar conversa com {label}',
  Status: propertyLabels.status,
  'texts.createdByMe': 'Criado por mim',
  '{label}, {count} agent': '{label}, {count} agente',
  '{label}, {count} agents': '{label}, {count} agentes',
})
