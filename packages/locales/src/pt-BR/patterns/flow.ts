import type { PatternTexts } from '@tc96/patterns/locale/types'
import { vocabulary } from '../vocabulary'

const directions: Readonly<Record<string, string>> = {
  down: 'baixo',
  left: 'a esquerda',
  right: 'a direita',
  up: 'cima',
}

export const flowCanvas: PatternTexts['flowCanvas'] = {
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
  edgeInstructions:
    'Pressione Enter ou espaço para selecionar uma conexão. Pressione Delete para remover ou Esc para cancelar.',
  emptyDescription: 'Adicione o primeiro passo para começar o fluxo.',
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
  place: (name) => `Clique onde ${name} deve ficar`,
  placeCancel: 'Cancelar',
  placeCenter: 'Pôr no centro',
  placeRepeat: 'coloca outro',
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
  stepInstructions:
    'Pressione Enter ou espaço para selecionar um passo. Use as setas para mover. Pressione Delete para remover e Esc para cancelar.',
  stepLockedInstructions:
    'Pressione Enter ou espaço para selecionar um passo. Pressione Delete para remover e Esc para cancelar.',
  stepMenu: (name) => `Ações de ${name}`,
  stepMoved: (direction, x, y) =>
    `Passo movido para ${directions[direction] ?? direction}. Nova posição, x: ${x}, y: ${y}`,
  stepName: (name, type, status) => `${name}, ${type}, ${status}`,
  stepRoleDescription: 'passo',
  stepToolbar: (name) => `Ações de ${name}`,
  targetHandle: (name) => `Conectar em ${name}`,
  zoomIn: 'Aumentar zoom',
  zoomLevel: (percent) => `Nível de zoom ${percent}%`,
  zoomOut: 'Diminuir zoom',
}

export const flowInspector: PatternTexts['flowInspector'] = {
  abandonment: 'Abandono',
  close: 'Fechar detalhes do passo',
  completed: 'Concluídas',
  details: 'Detalhes',
  duration: 'Duração',
  empty: '—',
  entered: 'Entradas',
  lastRun: 'Última execução',
  logAllSteps: 'Todos os passos',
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
  tabs: { build: 'Build', logs: 'Logs', status: vocabulary.property.status },
  tabsLabel: 'Seções do passo',
  testRuns: 'Execuções de teste',
  unconnectedDescription: 'Conecte um passo a este.',
  unconnectedTitle: 'Nada chega a este passo.',
}

export const flowRunCard: PatternTexts['flowRunCard'] = {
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

export const flowShortcuts: PatternTexts['flowShortcuts'] = {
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

export const flowStepDock: PatternTexts['flowStepDock'] = {
  title: 'Passos',
}

export const flowStepLibrary: PatternTexts['flowStepLibrary'] = {
  empty: 'Nenhum passo disponível',
  filter: 'Filtrar passos',
  filterAll: 'Todos os grupos',
  filterClear: 'Limpar filtros',
  filterGroup: 'Grupo',
  layout: 'Exibição',
  layoutGrid: 'Grade',
  layoutList: 'Lista',
  title: 'Passos',
}

export const flowStepPicker: PatternTexts['flowStepPicker'] = {
  empty: 'Nenhum passo com esse nome',
  search: 'Buscar passo',
  title: 'Escolher passo',
}
