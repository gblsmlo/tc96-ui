import type { FlowCanvasLabels, FlowShortcutsLabels } from '@tc96/patterns'
import type { FlowInspectorLabels } from '@tc96/patterns'
import type {
  FlowRunCardLabels,
  FlowStepLibraryLabels,
} from '@tc96/patterns/flow/step-library/core'

import { propertyLabels } from '../vocabulary.ts'

export const flowCanvasLabels: FlowCanvasLabels = {
  actions: {
    'add-after': (name) => `Adicionar um passo depois de ${name}`,
    'add-branch': (name) => `Adicionar ramo em ${name}`,
    delete: (name) => `Excluir ${name}`,
    duplicate: (name) => `Duplicar ${name}`,
    edit: (name) => `Editar ${name}`,
    view: (name) => `Ver ${name}`,
  },
  addAfterLeaf: (name) => `Adicionar um passo depois de ${name}`,
  canvas: 'Canvas do fluxo',
  controls: 'Controles do canvas',
  edgeAdd: (label) =>
    label
      ? `Adicionar um passo no caminho ${label}`
      : 'Adicionar um passo aqui',
  edgeRemove: (label) =>
    label ? `Remover a conexão do caminho ${label}` : 'Remover esta conexão',
  emptyDescription:
    'Arraste um passo da biblioteca ou clique em Adicionar passo.',
  emptyTitle: 'Nenhum passo ainda',
  menuActions: {
    'add-after': 'Adicionar passo depois',
    'add-branch': 'Adicionar ramo',
    delete: 'Excluir',
    duplicate: 'Duplicar',
    edit: 'Editar',
    view: 'Ver',
  },
  minimap: 'Minimapa',
  mode: 'Modo do cursor',
  pan: 'Mover',
  select: 'Selecionar',
  sourceHandle: (name) => `Conectar a partir de ${name}`,
  statuses: {
    failed: 'Falhou',
    idle: 'Parado',
    'not-run': 'Não executado',
    running: 'Executando',
    skipped: 'Ignorado',
    success: 'Sucesso',
  },
  stepMenu: (name) => `Ações de ${name}`,
  stepName: (name, type, status) => `${name}, ${type}, ${status}`,
  stepRoleDescription: 'passo',
  stepToolbar: (name) => `Ações de ${name}`,
  targetHandle: (name) => `Conectar em ${name}`,
  zoomIn: 'Aumentar zoom',
  zoomLevel: (percent) => `Nível de zoom ${percent}%`,
  zoomOut: 'Diminuir zoom',
}

export const flowShortcutsLabels: FlowShortcutsLabels = {
  actualSize: 'Tamanho real',
  fit: 'Ajustar à tela',
  pan: 'Mover',
  remove: 'Excluir passo',
  select: 'Selecionar',
  title: 'Atalhos de teclado',
  trigger: 'Atalhos de teclado',
  zoomIn: 'Aumentar zoom',
  zoomOut: 'Diminuir zoom',
}

export const flowInspectorLabels: FlowInspectorLabels = {
  abandonment: 'Abandono',
  close: 'Fechar detalhes do passo',
  completed: 'Concluídas',
  details: 'Detalhes',
  duration: 'Duração',
  empty: '—',
  entered: 'Entradas',
  lastRun: 'Última execução',
  logAllSteps: 'Todos os passos',
  logCount: (count) => (count === 1 ? '1 entrada' : `${count} entradas`),
  logFilter: 'Filtrar logs',
  logThisStep: 'Este passo',
  logsEmptyDescription: 'Execute o fluxo para ver o que cada passo registra.',
  logsEmptyTitle: 'Sem logs ainda',
  noRunNote: 'Nenhuma execução chegou a este passo.',
  run: 'Execução',
  state: 'Estado',
  statuses: {
    failed: 'Falhou',
    idle: 'Ocioso',
    'not-run': 'Não executado',
    running: 'Executando',
    skipped: 'Ignorado',
    success: 'Sucesso',
  },
  tabs: { build: 'Build', logs: 'Logs', status: propertyLabels.status },
  tabsLabel: 'Seções do passo',
  testRuns: 'Execuções de teste',
  title: 'Detalhes do passo',
  unconnectedDescription: 'Conecte um passo a este.',
  unconnectedTitle: 'Nada chega a este passo.',
}

export const flowStepLibraryLabels: FlowStepLibraryLabels = {
  empty: 'Nenhum passo disponível',
  hint: 'Arraste um passo para o canvas ou clique para adicionar',
  title: 'Passos',
}

export const flowRunCardLabels: FlowRunCardLabels = {
  statuses: {
    failed: 'Falhou',
    idle: 'Pronta',
    'not-run': 'Não executada',
    running: 'Executando',
    skipped: 'Ignorada',
    success: 'Concluída',
  },
  summary: '{completed} de {total} passos concluídos',
  title: 'Última execução',
}

export const flowCanvasPtBr = { labels: flowCanvasLabels }
export const flowInspectorPtBr = { labels: flowInspectorLabels }
export const flowStepLibraryPtBr = { labels: flowStepLibraryLabels }
export const flowRunCardPtBr = { labels: flowRunCardLabels }
export const flowShortcutsPopoverPtBr = { labels: flowShortcutsLabels }
