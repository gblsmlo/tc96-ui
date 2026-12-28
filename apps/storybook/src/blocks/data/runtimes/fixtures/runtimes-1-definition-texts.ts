import { runtimes1Definition } from '@tc96/blocks/data/runtimes/runtimes-1/runtimes-1-definition'
import { toPtBr } from '../../../../config/translate.ts'
import { propertyLabels, stateLabels } from '../../../../config/vocabulary.ts'

export const runtimes1DefinitionPtBr = toPtBr(runtimes1Definition, {
  'Add runtime': 'Adicionar runtime',
  Agents: 'Agentes',
  'Agents on {label}': 'Agentes em {label}',
  'Could not load the runtimes': 'Não foi possível carregar os runtimes',
  Host: 'Host',
  Kind: propertyLabels.type,
  'Last heartbeat': 'Último sinal',
  'Loading runtimes': 'Carregando runtimes',
  Never: 'Nunca',
  'No agents': 'Nenhum agente',
  'No runtimes match these filters.': 'Nenhum runtime corresponde aos filtros.',
  'No runtimes to show.': 'Nenhum runtime para mostrar.',
  Restart: 'Reiniciar',
  'Runtime controls': 'Controles dos runtimes',
  'Running tasks': 'Tarefas em execução',
  Version: 'Versão',
  'labels.columns.status': propertyLabels.status,
  'labels.options.status.offline': stateLabels.offline,
  'labels.options.status.online': stateLabels.online,
  '{running} of {limit} tasks running':
    '{running} de {limit} tarefas em execução',
  '{running} of {limit} tasks running, at the limit':
    '{running} de {limit} tarefas em execução, no limite',
})
