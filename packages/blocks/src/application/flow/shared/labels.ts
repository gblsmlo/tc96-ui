import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { FlowPageLabels } from './types'

export const defaultFlowPageLabels: FlowPageLabels = {
  actions: 'Flow actions',
  add: 'Add step',
  addStep: 'Add step',
  askAi: 'Ask AI',
  assistantPlaceholder: 'Ask about this flow…',
  cancel: 'Cancel',
  canvasGroup: 'Canvas',
  clearDialogDescription:
    'The states and metrics of the last run are removed from every step.',
  clearDialogTitle: 'Clear the results?',
  clearResults: 'Clear results',
  copyJson: 'Copy as JSON',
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
  lock: 'Lock canvas',
  newStep: 'New step',
  next: 'Next step →',
  notAdded: 'Not added yet',
  organizeTree: 'Arrange tree',
  redo: 'Redo',
  restoreExample: 'Restore example',
  run: 'Run once',
  runEmptyAction: 'Run once',
  save: 'Save step',
  snapToGrid: 'Snap to grid',
  stepCount: (count) => `${count} ${count === 1 ? 'step' : 'steps'}`,
  tidy: 'Rearrange',
  undo: 'Undo',
  viewing: 'Viewing',
}

export const workflowPageLabels: Partial<FlowPageLabels> = {
  actions: 'Workflow actions',
  assistantPlaceholder: 'Ask about this workflow',
  run: 'Run once',
}

export const agentPageLabels: Partial<FlowPageLabels> = {
  actions: 'Agent actions',
  assistantPlaceholder: 'Ask about this agent',
  run: 'Run test',
  runEmptyAction: 'Run test',
}

export function resolveFlowPageLabels(
  kind: Partial<FlowPageLabels>,
  labels?: Partial<FlowPageLabels>,
): FlowPageLabels {
  return { ...defaultFlowPageLabels, ...kind, ...labels }
}
