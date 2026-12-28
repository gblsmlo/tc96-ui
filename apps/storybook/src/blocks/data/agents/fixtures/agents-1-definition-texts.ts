import { agents1Definition } from '@tc96/blocks/data/agents/agents-1/agents-1-definition'
import { toPtBr } from '../../../../config/translate.ts'
import { propertyLabels, stateLabels } from '../../../../config/vocabulary.ts'

export const agents1DefinitionPtBr = toPtBr(agents1Definition, {
  'Actions for the selected agents': 'Ações dos agentes selecionados',
  Agent: 'Agente',
  'Agent controls': 'Controles dos agentes',
  'All agents': 'Todos os agentes',
  'Could not load the agents': 'Não foi possível carregar os agentes',
  Failed: stateLabels.failed,
  Idle: stateLabels.idle,
  'Last run': 'Última execução',
  'Loading agents': 'Carregando agentes',
  Model: 'Modelo',
  'New agent': 'Novo agente',
  'No agents match these filters.': 'Nenhum agente com esses filtros.',
  'No agents to show.': 'Nenhum agente para mostrar.',
  'No runs yet': 'Nenhuma execução',
  'Open agent {label}': 'Abrir agente {label}',
  Owner: propertyLabels.owner,
  Paused: stateLabels.paused,
  Running: stateLabels.running,
  'Select all agents': 'Selecionar todos os agentes',
  Status: propertyLabels.status,
  'Success rate': 'Taxa de sucesso',
  '{count} agent selected': '{count} agente selecionado',
  '{count} agents selected': '{count} agentes selecionados',
})
