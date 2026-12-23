import { propertyLabels } from '../../../vocabulary.ts'
import type { Dashboard4Labels } from '@tc96/blocks/application/dashboard/dashboard-4/types'

const labels: Dashboard4Labels = {
  addModule: 'Adicionar módulo',
  columnActions: 'Ações',
  columnModule: 'Módulo',
  columnProgress: 'Progresso',
  columnStatus: propertyLabels.status,
  columnWindow: 'Janela',
  emptyDescription: 'Os módulos aparecem aqui assim que forem criados.',
  emptyTitle: 'Nenhum módulo ainda',
  errorDescription: 'Tente novamente em instantes.',
  errorTitle: 'Não foi possível carregar os módulos',
  favorite: (module) => `Favoritar ${module}`,
  filter: 'Filtrar por status',
  indicators: 'Indicadores',
  loading: 'Carregando módulos',
  modulesTitle: 'Módulos',
  nextPage: 'Próxima página',
  noModules: 'Nenhum módulo encontrado',
  open: (module) => `Abrir ${module}`,
  pageOf: (page, pageCount) => `Página ${page} de ${pageCount}`,
  pagination: 'Paginação dos módulos',
  previousPage: 'Página anterior',
  rangeOf: (from, to, total) => `${from}–${to} de ${total} módulos`,
  ready: (percent) => `${percent} pronto`,
  retry: 'Tentar novamente',
  rowActionsFor: (module) => `Ações de ${module}`,
  search: 'Buscar módulo',
  sortBy: (column) => `Ordenar por ${column}`,
  tasks: (done, total) => `${done}/${total} tarefas`,
  title: 'Rastreador de módulos',
  windowDays: (days) => `Janela de ${days} dias`,
}

export const dashboard4PtBr = { labels }
