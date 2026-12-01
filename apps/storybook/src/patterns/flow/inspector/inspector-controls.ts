import type { FlowInspectorTab, FlowRunStatus } from '@tc96/ui/patterns'
import type { InspectorLogSetName } from './inspector-variants.ts'

export interface InspectorControls {
  badge: string
  disabledTabs: boolean
  footer: boolean
  headerActions: boolean
  icon: boolean
  logs: InspectorLogSetName
  open: boolean
  runStatus: FlowRunStatus
  tab: FlowInspectorTab
  title: string
  unconnected: boolean
  width: string
}

export const inspectorControlArgs: InspectorControls = {
  badge: 'Visualizando',
  disabledTabs: false,
  footer: true,
  headerActions: true,
  icon: true,
  logs: 'entries',
  open: true,
  runStatus: 'failed',
  tab: 'build',
  title: 'Enviar cobrança',
  unconnected: false,
  width: '24rem',
}
