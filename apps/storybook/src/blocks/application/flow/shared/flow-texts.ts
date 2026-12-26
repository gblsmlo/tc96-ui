import { assistantLabels } from '../../../../patterns/chat/assistant/fixtures/assistant-texts.ts'
import {
  flowCanvasLabels,
  flowInspectorLabels,
  flowRunCardLabels,
  flowShortcutsLabels,
  flowStepLibraryLabels,
  flowStepPickerLabels,
} from '../../../../patterns/flow/fixtures/flow-texts.ts'
import { propertyLabels } from '../../../../config/vocabulary.ts'
import type { FlowPageLabels } from '@tc96/blocks/application/flow/shared/types'

export const flowPageLabels: FlowPageLabels = {
  add: 'Adicionar passo',
  addStep: 'Adicionar passo',
  assistant: assistantLabels,
  assistantPlaceholder: 'Pergunte sobre este fluxo…',
  cancel: 'Cancelar',
  canvas: flowCanvasLabels,
  delete: 'Excluir passo',
  deleteConfirm: 'Excluir',
  deleteDialogDescription: (name, connections) =>
    `${name} tem ${connections} ${connections === 1 ? 'conexão' : 'conexões'}, que também saem do fluxo.`,
  deleteDialogTitle: (name) => `Excluir ${name}?`,
  detailDescription: 'Descrição',
  detailId: 'Id do passo',
  detailInputs: 'Entradas',
  detailLastRun: 'Última execução',
  detailName: 'Nome',
  detailNext: 'Próximos passos',
  detailOutputs: 'Saídas',
  detailOwner: propertyLabels.owner,
  detailPath: 'Caminho',
  detailType: propertyLabels.type,
  edit: 'Editar passo',
  inspector: flowInspectorLabels,
  library: flowStepLibraryLabels,
  picker: flowStepPickerLabels,
  runCard: flowRunCardLabels,
  shortcuts: flowShortcutsLabels,
  formDescription: 'Descrição',
  formName: 'Nome',
  formNameRequired: 'Informe o nome do passo.',
  formOwner: propertyLabels.owner,
  formOwnerNone: 'Sem responsável',
  formPath: 'Caminho',
  formType: propertyLabels.type,
  insertAfter: (name, path) =>
    path ? `Depois de ${name}, no caminho ${path}` : `Depois de ${name}`,
  insertFree: 'Sem conexão',
  lock: 'Travar canvas',
  newStep: 'Novo passo',
  next: 'Próximo passo →',
  notAdded: 'Ainda não adicionado',
  organizeTree: 'Organizar árvore',
  redo: 'Refazer',
  runEmptyAction: 'Executar uma vez',
  save: 'Salvar passo',
  snapToGrid: 'Alinhar à grade',
  stepCount: (count) => `${count} ${count === 1 ? 'passo' : 'passos'}`,
  tidy: 'Reorganizar',
  undo: 'Desfazer',
  viewing: 'Visualizando',
}

export const workflowPageLabels: Partial<FlowPageLabels> = {
  assistantPlaceholder: 'Pergunte sobre este workflow',
}

export const agentPageLabels: Partial<FlowPageLabels> = {
  assistantPlaceholder: 'Pergunte sobre este agente',
  runEmptyAction: 'Executar teste',
}
