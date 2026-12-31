import { vocabulary } from '../../vocabulary'
import type { FlowPageLabels } from '@tc96/blocks/application/flow/shared/types'

const flowPageLabels: FlowPageLabels = {
  add: 'Adicionar passo',
  addStep: 'Adicionar passo',
  assistantPlaceholder: 'Pergunte sobre este fluxo…',
  cancel: 'Cancelar',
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
  detailOwner: vocabulary.property.owner,
  detailPath: 'Caminho',
  detailType: vocabulary.property.type,
  edit: 'Editar passo',
  formDescription: 'Descrição',
  formName: 'Nome',
  formNameRequired: 'Informe o nome do passo.',
  formOwner: vocabulary.property.owner,
  formOwnerNone: 'Sem responsável',
  formPath: 'Caminho',
  formType: vocabulary.property.type,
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

export const flow1Labels: FlowPageLabels = {
  ...flowPageLabels,
  assistantPlaceholder: 'Pergunte sobre este workflow',
}

export const flow2Labels: FlowPageLabels = {
  ...flowPageLabels,
  assistantPlaceholder: 'Pergunte sobre este agente',
  runEmptyAction: 'Executar teste',
}
