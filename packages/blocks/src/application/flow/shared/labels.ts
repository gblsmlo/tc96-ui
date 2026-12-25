import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { FlowPageLabels } from './types'

export const defaultFlowPageLabels: FlowPageLabels = {
  add: 'Add step',
  addStep: 'Add step',
  assistantPlaceholder: 'Ask about this flow…',
  cancel: 'Cancel',
  delete: 'Delete step',
  deleteConfirm: 'Delete',
  deleteDialogDescription: (name, connections) =>
    `${name} has ${connections} ${connections === 1 ? 'connection' : 'connections'}, which also leave the flow.`,
  deleteDialogTitle: (name) => `Delete ${name}?`,
  detailDescription: 'Description',
  detailId: 'Step ID',
  detailInputs: 'Inputs',
  detailLastRun: 'Last run',
  detailName: 'Name',
  detailNext: 'Next steps',
  detailOutputs: 'Outputs',
  detailOwner: propertyLabels.owner,
  detailPath: 'Path',
  detailType: propertyLabels.type,
  edit: 'Edit step',
  formDescription: 'Description',
  formName: 'Name',
  formNameRequired: 'Enter the step name.',
  formOwner: propertyLabels.owner,
  formOwnerNone: 'No owner',
  formPath: 'Path',
  formType: propertyLabels.type,
  insertAfter: (name, path) =>
    path ? `After ${name}, on the ${path} path` : `After ${name}`,
  insertFree: 'With no connection',
  lock: 'Lock canvas',
  newStep: 'New step',
  next: 'Next step →',
  notAdded: 'Not added yet',
  organizeTree: 'Arrange tree',
  redo: 'Redo',
  runEmptyAction: 'Run once',
  save: 'Save step',
  snapToGrid: 'Snap to grid',
  stepCount: (count) => `${count} ${count === 1 ? 'step' : 'steps'}`,
  tidy: 'Rearrange',
  undo: 'Undo',
  viewing: 'Viewing',
}

export const workflowPageLabels: Partial<FlowPageLabels> = {
  assistantPlaceholder: 'Ask about this workflow',
}

export const agentPageLabels: Partial<FlowPageLabels> = {
  assistantPlaceholder: 'Ask about this agent',
  runEmptyAction: 'Run test',
}

export function resolveFlowPageLabels(
  kind: Partial<FlowPageLabels>,
  labels?: Partial<FlowPageLabels>,
): FlowPageLabels {
  return { ...defaultFlowPageLabels, ...kind, ...labels }
}
