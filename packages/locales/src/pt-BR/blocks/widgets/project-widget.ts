import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const projectWidget1Labels = {
  decision: 'Decisão necessária',
  empty: 'Nenhuma atualização ainda',
  errorTitle: 'Não foi possível carregar a atualização',
  health: {
    'at-risk': 'Em risco',
    'off-track': 'Fora do prazo',
    'on-track': 'No prazo',
  },
  loading: 'Carregando a atualização',
  signal: 'As tarefas indicam {health}: {reason}',
  stale: 'Desatualizada',
} satisfies TextTree

export const projectWidget2Labels = {
  days: {
    one: '{count} dia',
    other: '{count} dias',
  },
  empty: 'Nenhum marco ainda',
  errorTitle: 'Não foi possível carregar os marcos',
  loading: 'Carregando os marcos',
  state: {
    'at-risk': 'Em risco',
    blocked: vocabulary.status.blocked,
    done: vocabulary.status.done,
    'on-track': 'No prazo',
  },
  waiting: 'À espera de {owner}',
} satisfies TextTree
