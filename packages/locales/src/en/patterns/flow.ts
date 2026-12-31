import type { PatternTexts } from '@tc96/patterns/locale/types'
import { vocabulary } from '../vocabulary'

export const flowCanvas: PatternTexts['flowCanvas'] = {
  actions: {
    'add-after': (name) => `Add a step after ${name}`,
    'add-branch': (name) => `Add a branch to ${name}`,
    delete: (name) => `Delete ${name}`,
    duplicate: (name) => `Duplicate ${name}`,
    edit: (name) => `Edit ${name}`,
    view: (name) => `View ${name}`,
  },
  addAfterLeaf: (name) => `Add a step after ${name}`,
  canvas: 'Flow canvas',
  controls: 'Canvas controls',
  edgeAdd: (label) =>
    label ? `Add a step on the ${label} path` : 'Add a step here',
  edgeRemove: (label) =>
    label
      ? `Remove the connection of the ${label} path`
      : 'Remove this connection',
  edgeInstructions:
    'Press enter or space to select a connection. Press delete to remove it or escape to cancel.',
  emptyDescription: 'Add the first step to start the flow.',
  emptyTitle: 'No steps yet',
  menuActions: {
    'add-after': 'Add step after',
    'add-branch': 'Add branch',
    delete: 'Delete',
    duplicate: 'Duplicate',
    edit: 'Edit',
    view: 'View',
  },
  minimap: 'Minimap',
  mode: 'Cursor mode',
  pan: 'Pan',
  place: (name) => `Click where ${name} goes`,
  placeCancel: 'Cancel',
  placeCenter: 'Place in the center',
  placeRepeat: 'places another',
  select: 'Select',
  sourceHandle: (name) => `Connect from ${name}`,
  statuses: {
    failed: 'Failed',
    idle: 'Idle',
    'not-run': 'Not run',
    running: 'Running',
    skipped: 'Skipped',
    success: 'Success',
  },
  stepInstructions:
    'Press enter or space to select a step. Use the arrow keys to move it. Press delete to remove it and escape to cancel.',
  stepLockedInstructions:
    'Press enter or space to select a step. Press delete to remove it and escape to cancel.',
  stepMenu: (name) => `Actions for ${name}`,
  stepMoved: (direction, x, y) =>
    `Moved the selected step ${direction}. New position, x: ${x}, y: ${y}`,
  stepName: (name, type, status) => `${name}, ${type}, ${status}`,
  stepRoleDescription: 'step',
  stepToolbar: (name) => `Actions for ${name}`,
  targetHandle: (name) => `Connect to ${name}`,
  zoomIn: 'Zoom in',
  zoomLevel: (percent) => `Zoom level ${percent}%`,
  zoomOut: 'Zoom out',
}

export const flowShortcuts: PatternTexts['flowShortcuts'] = {
  actualSize: 'Actual size',
  fit: 'Fit to screen',
  pan: 'Pan',
  remove: 'Delete step',
  select: 'Select',
  title: 'Keyboard shortcuts',
  trigger: 'Keyboard shortcuts',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
}

export const flowInspector: PatternTexts['flowInspector'] = {
  abandonment: 'Drop-off',
  close: 'Close step details',
  completed: 'Completed',
  details: 'Details',
  duration: 'Duration',
  empty: '—',
  entered: 'Entered',
  lastRun: 'Last run',
  logAllSteps: 'All steps',
  logFilter: 'Filter logs',
  logThisStep: 'This step',
  logsEmptyDescription: 'Run the flow to see what each step logs.',
  logsEmptyTitle: 'No logs yet',
  noRunNote: 'No run reached this step.',
  run: 'Run',
  state: 'State',
  statuses: {
    failed: 'Failed',
    idle: 'Idle',
    'not-run': 'Not run',
    running: 'Running',
    skipped: 'Skipped',
    success: 'Success',
  },
  tabs: { build: 'Build', logs: 'Logs', status: vocabulary.property.status },
  tabsLabel: 'Step sections',
  testRuns: 'Test runs',
  unconnectedDescription: 'Connect a step to this one.',
  unconnectedTitle: 'Nothing reaches this step.',
}

export const flowStepDock: PatternTexts['flowStepDock'] = {
  title: 'Steps',
}

export const flowStepLibrary: PatternTexts['flowStepLibrary'] = {
  empty: 'No steps available',
  filter: 'Filter steps',
  filterAll: 'All groups',
  filterClear: 'Clear filters',
  filterGroup: 'Group',
  layout: 'Display',
  layoutGrid: 'Grid',
  layoutList: 'List',
  title: 'Steps',
}

export const flowStepPicker: PatternTexts['flowStepPicker'] = {
  empty: 'No step matches the search',
  search: 'Search steps',
  title: 'Choose a step',
}

export const flowRunCard: PatternTexts['flowRunCard'] = {
  statuses: {
    failed: 'Failed',
    idle: 'Ready',
    'not-run': 'Not run',
    running: 'Running',
    skipped: 'Skipped',
    success: 'Completed',
  },
  summary: '{completed} of {total} steps completed',
  title: 'Last run',
}
