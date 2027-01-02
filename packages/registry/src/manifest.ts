import { isAbsolute, normalize, posix } from 'node:path'
import ts from 'typescript'

export const patternNames = [
  'activity',
  'collection',
  'properties',
  'editable',
  'checklist',
  'checkbox-card',
  'command',
  'composer',
  'record-dialog',
  'record-preview',
  'record-group',
  'record-properties',
  'record-status-list',
  'widgets',
  'rich-text-editor',
  'state-surface',
  'settings',
  'chats-panel',
  'wizard',
  'flow-canvas',
  'flow-step-library',
  'flow-step-dock',
  'flow-inspector',
  'chat-assistant',
  'chat-conversation',
  'list',
  'charts',
  'page',
  'side-panel',
  'app-shell',
  'navbar',
] as const
export type PatternName = (typeof patternNames)[number]
/** Folder under packages/patterns/src, kept as the path in the consumer. */
export const patternSources: Record<PatternName, string> = {
  activity: 'activity',
  collection: 'collection',
  properties: 'properties',
  editable: 'editable',
  checklist: 'checklist',
  'checkbox-card': 'checkbox-card',
  command: 'command',
  composer: 'composer',
  'record-dialog': 'records/record-dialog',
  'record-preview': 'records/record-preview',
  'record-group': 'records/record-group',
  'record-properties': 'records/record-properties',
  'record-status-list': 'status-list',
  widgets: 'widgets',
  charts: 'charts',
  'rich-text-editor': 'rich-text-editor',
  'state-surface': 'state-surface',
  settings: 'setting-surface',
  'chats-panel': 'chat/chats-panel',
  wizard: 'wizard',
  'flow-canvas': 'flow/canvas',
  'flow-step-library': 'flow/step-library',
  'flow-step-dock': 'flow/step-dock',
  'flow-inspector': 'flow/inspector',
  'chat-assistant': 'chat/assistant',
  'chat-conversation': 'chat/conversation',
  list: 'list',
  page: 'page',
  'side-panel': 'side-panel',
  'app-shell': 'app-shell',
  navbar: 'navbar',
}
/** Folder under packages/blocks/src, kept as the path in the consumer. */
export const blockSources = {
  'editor-3': 'application/editor/editor-3',
  'editor-4': 'application/editor/editor-4',
  'editor-5': 'application/editor/editor-5',
  'flow-1': 'application/flow/flow-1',
  'flow-2': 'application/flow/flow-2',
  'forgot-password-1': 'auth/forgot-password/forgot-password-1',
  'forgot-password-2': 'auth/forgot-password/forgot-password-2',
  'forgot-password-6': 'auth/forgot-password/forgot-password-6',
  'login-1': 'auth/login/login-1',
  'login-2': 'auth/login/login-2',
  'login-3': 'auth/login/login-3',
  'login-4': 'auth/login/login-4',
  'login-5': 'auth/login/login-5',
  'login-6': 'auth/login/login-6',
  'login-7': 'auth/login/login-7',
  'login-8': 'auth/login/login-8',
  'login-9': 'auth/login/login-9',
  'login-10': 'auth/login/login-10',
  'magic-link-6': 'auth/magic-link/magic-link-6',
  'otp-1': 'auth/otp/otp-1',
  'reset-password-1': 'auth/reset-password/reset-password-1',
  'reset-password-2': 'auth/reset-password/reset-password-2',
  'reset-password-6': 'auth/reset-password/reset-password-6',
  'signup-1': 'auth/signup/signup-1',
  'signup-2': 'auth/signup/signup-2',
  'signup-3': 'auth/signup/signup-3',
  'signup-6': 'auth/signup/signup-6',
  'record-dialog-calendar-1':
    'records/record-dialog-calendar/record-dialog-calendar-1',
  'record-dialog-campaigns-1':
    'records/record-dialog-campaigns/record-dialog-campaigns-1',
  'record-dialog-campaigns-2':
    'records/record-dialog-campaigns/record-dialog-campaigns-2',
  'record-dialog-campaigns-3':
    'records/record-dialog-campaigns/record-dialog-campaigns-3',
  'record-dialog-campaigns-4':
    'records/record-dialog-campaigns/record-dialog-campaigns-4',
  'record-dialog-contacts-1':
    'records/record-dialog-contacts/record-dialog-contacts-1',
  'record-dialog-documents-1':
    'records/record-dialog-documents/record-dialog-documents-1',
  'record-dialog-documents-2':
    'records/record-dialog-documents/record-dialog-documents-2',
  'record-dialog-documents-3':
    'records/record-dialog-documents/record-dialog-documents-3',
  'record-dialog-finance-1':
    'records/record-dialog-finance/record-dialog-finance-1',
  'record-dialog-finance-2':
    'records/record-dialog-finance/record-dialog-finance-2',
  'record-dialog-finance-3':
    'records/record-dialog-finance/record-dialog-finance-3',
  'record-dialog-finance-4':
    'records/record-dialog-finance/record-dialog-finance-4',
  'record-dialog-finance-5':
    'records/record-dialog-finance/record-dialog-finance-5',
  'record-dialog-finance-6':
    'records/record-dialog-finance/record-dialog-finance-6',
  'record-dialog-finance-7':
    'records/record-dialog-finance/record-dialog-finance-7',
  'record-dialog-finance-8':
    'records/record-dialog-finance/record-dialog-finance-8',
  'record-dialog-finance-9':
    'records/record-dialog-finance/record-dialog-finance-9',
  'record-dialog-leads-1': 'records/record-dialog-leads/record-dialog-leads-1',
  'record-dialog-legal-1': 'records/record-dialog-legal/record-dialog-legal-1',
  'record-dialog-tasks-1': 'records/record-dialog-tasks/record-dialog-tasks-1',
  'record-group-activity-1':
    'records/record-group-activity/record-group-activity-1',
  'record-group-associations-1':
    'records/record-group-associations/record-group-associations-1',
  'record-group-contact-1':
    'records/record-group-contact/record-group-contact-1',
  'record-group-files-1': 'records/record-group-files/record-group-files-1',
  'record-group-info-1': 'records/record-group-info/record-group-info-1',
  'record-group-properties-1':
    'records/record-group-properties/record-group-properties-1',
  'record-group-schedule-1':
    'records/record-group-schedule/record-group-schedule-1',
  'record-preview-1': 'records/record-preview/record-preview-1',
  'record-preview-2': 'records/record-preview/record-preview-2',
  'record-preview-3': 'records/record-preview/record-preview-3',
  'record-properties-agents-1':
    'records/record-properties-agents/record-properties-agents-1',
  'record-properties-calendar-1':
    'records/record-properties-calendar/record-properties-calendar-1',
  'record-properties-campaigns-1':
    'records/record-properties-campaigns/record-properties-campaigns-1',
  'record-properties-contacts-1':
    'records/record-properties-contacts/record-properties-contacts-1',
  'record-properties-documents-1':
    'records/record-properties-documents/record-properties-documents-1',
  'record-properties-finance-1':
    'records/record-properties-finance/record-properties-finance-1',
  'record-properties-leads-1':
    'records/record-properties-leads/record-properties-leads-1',
  'record-properties-legal-1':
    'records/record-properties-legal/record-properties-legal-1',
  'record-properties-projects-1':
    'records/record-properties-projects/record-properties-projects-1',
  'record-properties-tasks-1':
    'records/record-properties-tasks/record-properties-tasks-1',
  'record-single-agent-1': 'records/record-single-agent/record-single-agent-1',
  'record-single-calendar-1':
    'records/record-single-calendar/record-single-calendar-1',
  'record-single-campaign-1':
    'records/record-single-campaign/record-single-campaign-1',
  'record-single-contact-1':
    'records/record-single-contact/record-single-contact-1',
  'record-single-contact-2':
    'records/record-single-contact/record-single-contact-2',
  'record-single-contract-1':
    'records/record-single-contract/record-single-contract-1',
  'record-single-crm-1': 'records/record-single-crm/record-single-crm-1',
  'record-single-crm-2': 'records/record-single-crm/record-single-crm-2',
  'record-single-crm-3': 'records/record-single-crm/record-single-crm-3',
  'record-single-crm-4': 'records/record-single-crm/record-single-crm-4',
  'record-single-document-1':
    'records/record-single-document/record-single-document-1',
  'record-single-finance-1':
    'records/record-single-finance/record-single-finance-1',
  'record-single-finance-2':
    'records/record-single-finance/record-single-finance-2',
  'record-single-finance-3':
    'records/record-single-finance/record-single-finance-3',
  'record-single-legal-1': 'records/record-single-legal/record-single-legal-1',
  'record-single-legal-2': 'records/record-single-legal/record-single-legal-2',
  'record-single-task-1': 'records/record-single-task/record-single-task-1',
  'finance-dashboard-1': 'dashboards/finance-dashboard/finance-dashboard-1',
  'finance-dashboard-2': 'dashboards/finance-dashboard/finance-dashboard-2',
  'crm-widget-1': 'widgets/crm-widget/crm-widget-1',
  'crm-widget-2': 'widgets/crm-widget/crm-widget-2',
  'crm-widget-3': 'widgets/crm-widget/crm-widget-3',
  'crm-widget-4': 'widgets/crm-widget/crm-widget-4',
  'crm-widget-5': 'widgets/crm-widget/crm-widget-5',
  'crm-widget-6': 'widgets/crm-widget/crm-widget-6',
  'crm-widget-7': 'widgets/crm-widget/crm-widget-7',
  'crm-widget-8': 'widgets/crm-widget/crm-widget-8',
  'crm-widget-9': 'widgets/crm-widget/crm-widget-9',
  'finance-widget-1': 'widgets/finance-widget/finance-widget-1',
  'finance-widget-2': 'widgets/finance-widget/finance-widget-2',
  'finance-widget-3': 'widgets/finance-widget/finance-widget-3',
  'finance-widget-4': 'widgets/finance-widget/finance-widget-4',
  'finance-widget-5': 'widgets/finance-widget/finance-widget-5',
  'finance-widget-6': 'widgets/finance-widget/finance-widget-6',
  'finance-widget-7': 'widgets/finance-widget/finance-widget-7',
  'finance-widget-9': 'widgets/finance-widget/finance-widget-9',
  'finance-widget-10': 'widgets/finance-widget/finance-widget-10',
  'finance-widget-11': 'widgets/finance-widget/finance-widget-11',
  'finance-widget-12': 'widgets/finance-widget/finance-widget-12',
  'finance-widget-13': 'widgets/finance-widget/finance-widget-13',
  'finance-widget-14': 'widgets/finance-widget/finance-widget-14',
  'finance-widget-15': 'widgets/finance-widget/finance-widget-15',
  'finance-widget-16': 'widgets/finance-widget/finance-widget-16',
  'finance-widget-17': 'widgets/finance-widget/finance-widget-17',
  'finance-widget-18': 'widgets/finance-widget/finance-widget-18',
  'finance-widget-19': 'widgets/finance-widget/finance-widget-19',
  'timesheet-widget-1': 'widgets/timesheet-widget/timesheet-widget-1',
  'timesheet-widget-2': 'widgets/timesheet-widget/timesheet-widget-2',
  'timesheet-widget-3': 'widgets/timesheet-widget/timesheet-widget-3',
  'timesheet-widget-4': 'widgets/timesheet-widget/timesheet-widget-4',
  'calendar-1': 'data/calendar/calendar-1',
  'crm-1': 'data/crm/crm-1',
  'crm-2': 'data/crm/crm-2',
  'crm-4': 'data/crm/crm-4',
  'documents-1': 'data/documents/documents-1',
  'documents-2': 'data/documents/documents-2',
  'finance-1': 'data/finance/finance-1',
  'finance-2': 'data/finance/finance-2',
  'finance-3': 'data/finance/finance-3',
  'finance-4': 'data/finance/finance-4',
  'finance-5': 'data/finance/finance-5',
  'finance-6': 'data/finance/finance-6',
  'finance-7': 'data/finance/finance-7',
  'finance-8': 'data/finance/finance-8',
  'finance-9': 'data/finance/finance-9',
  'finance-10': 'data/finance/finance-10',
  'finance-11': 'data/finance/finance-11',
  'finance-12': 'data/finance/finance-12',
  'finance-13': 'data/finance/finance-13',
  'legal-1': 'data/legal/legal-1',
  'legal-2': 'data/legal/legal-2',
  'legal-3': 'data/legal/legal-3',
  'legal-4': 'data/legal/legal-4',
  'legal-5': 'data/legal/legal-5',
  'legal-6': 'data/legal/legal-6',
  'legal-7': 'data/legal/legal-7',
  'tasks-1': 'data/tasks/tasks-1',
  'tasks-2': 'data/tasks/tasks-2',
  'chat-init-1': 'ai-agents/chat-init/chat-init-1',
  'chat-init-2': 'ai-agents/chat-init/chat-init-2',
  'chat-init-3': 'ai-agents/chat-init/chat-init-3',
  'chat-init-4': 'ai-agents/chat-init/chat-init-4',
  'chat-init-5': 'ai-agents/chat-init/chat-init-5',
  'chat-init-6': 'ai-agents/chat-init/chat-init-6',
} as const satisfies Record<string, string>
export type BlockName = keyof typeof blockSources
export const blockNames = Object.keys(blockSources) as BlockName[]
export type ItemName = PatternName | BlockName
/** Items installed together with an item, because a block may not import another block. */
export const itemCompanions: Partial<Record<ItemName, ItemName[]>> = {
  'calendar-1': ['record-dialog-calendar-1'],
  'finance-1': [
    'record-dialog-finance-1',
    'record-dialog-finance-2',
    'record-dialog-finance-3',
    'record-dialog-finance-7',
    'record-single-finance-1',
  ],
  'finance-2': ['record-dialog-finance-1', 'record-single-finance-1'],
  'finance-3': ['record-dialog-finance-6', 'record-single-finance-1'],
  'finance-4': ['record-dialog-finance-5', 'record-single-finance-2'],
  'finance-5': ['record-dialog-finance-4', 'record-single-finance-3'],
  'finance-7': ['record-dialog-finance-7'],
  'finance-8': ['finance-9'],
  'finance-13': ['finance-widget-17'],
  'legal-1': ['record-dialog-legal-1', 'record-single-legal-1'],
  'record-single-campaign-1': [
    'record-dialog-campaigns-2',
    'record-dialog-campaigns-3',
    'record-dialog-campaigns-4',
  ],
  'record-single-contact-1': ['crm-widget-8'],
  'record-single-contact-2': ['crm-widget-8'],
  'record-single-crm-2': ['crm-widget-8'],
  'record-single-crm-3': ['crm-widget-8'],
  'record-single-crm-4': ['crm-widget-9'],
  'record-single-finance-1': ['finance-widget-3'],
  'record-single-finance-2': ['finance-widget-4'],
  'record-single-finance-3': ['finance-widget-9'],
  'tasks-1': ['record-dialog-tasks-1'],
  'tasks-2': ['record-dialog-tasks-1'],
}
/** The blocks that answer for an item that left the registry under its old name. */
export const replacedItems: Record<string, BlockName[]> = {
  'record-single-agents-1': ['record-single-agent-1'],
  'record-single-campaigns-1': ['record-single-campaign-1'],
  'record-single-contacts-1': ['record-single-contact-1'],
  'record-single-contacts-2': ['record-single-contact-2'],
  'record-single-tasks-1': ['record-single-task-1'],
  tasks: ['tasks-1', 'tasks-2'],
  legal: [
    'legal-1',
    'legal-2',
    'legal-3',
    'legal-4',
    'legal-5',
    'legal-6',
    'legal-7',
  ],
  crm: ['crm-1', 'crm-2', 'crm-4'],
  'crm-3': ['crm-2'],
  finance: ['finance-1', 'finance-2', 'finance-3', 'finance-4', 'finance-5'],
  'document-1': ['documents-1'],
  'document-2': ['documents-2'],
  'card-7': ['crm-widget-5'],
  'dashboard-7': ['finance-dashboard-1'],
  'content-editor-3': ['editor-3'],
  'content-editor-4': ['editor-4'],
  'content-editor-5': ['editor-5'],
  'document-editor-3': ['editor-3'],
  'document-editor-4': ['editor-4'],
  'document-editor-5': ['editor-5'],
  'list-3': ['finance-widget-6'],
  'list-6': ['finance-widget-7'],
  'rich-text-editor-3': ['editor-3'],
  'rich-text-editor-4': ['editor-4'],
  'rich-text-editor-5': ['editor-5'],
  'timeline-1': ['record-group-activity-1'],
  'timeline-4': ['record-group-activity-1'],
  'record-activity-1': ['record-group-activity-1'],
  'record-dialog-3': ['record-dialog-leads-1'],
  'record-dialog-4': ['record-dialog-contacts-1'],
  'record-dialog-legal': ['record-dialog-legal-1'],
  'record-dialog-document-1': ['record-dialog-documents-1'],
  'record-dialog-document-2': ['record-dialog-documents-2'],
  'record-dialog-document-3': ['record-dialog-documents-3'],
  'record-dialog-task-1': ['record-dialog-tasks-1'],
  'record-properties-calendar': ['record-properties-calendar-1'],
  'record-properties-contacts': ['record-properties-contacts-1'],
  'record-properties-leads': ['record-properties-leads-1'],
  'record-properties-legal': ['record-properties-legal-1'],
  'record-properties-notes': ['record-properties-documents-1'],
  'record-properties-notes-1': ['record-properties-documents-1'],
  'record-properties-projects': ['record-properties-projects-1'],
}
export function isBlock(name: string): name is BlockName {
  return blockNames.includes(name as BlockName)
}
/** The consumer's components.json aliases the patterns import from. */
export interface Aliases {
  ui: string
  utils: string
  hooks: string
  lib: string
  helpers: string
  patterns: string
  blocks: string
}
export const aliasNames = [
  'ui',
  'utils',
  'hooks',
  'lib',
  'helpers',
  'patterns',
  'blocks',
] as const
/**
 * Directories the CLI writes to besides blocks: helpers receives the helper
 * and core modules a block imports. ui and patterns come from @tc96/ui.
 */
export const pathNames = ['helpers'] as const
export type PathName = (typeof pathNames)[number]
export interface InstallConfig {
  aliases: Aliases
  /** blocks is resolved only when a block is installed. */
  paths: Record<PathName, string> & { blocks?: string }
}
export interface RegistryFile {
  path: string
  type: string
  content: string
  target?: string
}
export interface CompositionNode {
  id: string
  from: string
}
export interface CompositionEdge {
  parent: string
  child: string
  slot: string
  cardinality: 'one' | 'many'
  provider?: boolean
}
/** A pattern's composition.graph.json: which part goes inside which. */
export interface CompositionGraph {
  pattern: string
  nodes: CompositionNode[]
  edges: CompositionEdge[]
  reference: string
}
/** One prop of the component a block page mounts. */
export interface PromptProp {
  name: string
  type: string
  description: string
  required: boolean
}

/**
 * Everything an assembly prompt says that does not depend on the consumer,
 * with imports still written with the tc96-ui aliases. The registry ships it
 * in each block item, and `renderPrompt` writes it for one consumer.
 */
export interface PromptSource {
  item: string
  kind: 'pattern' | 'block'
  name: string
  goal: string
  folder: string
  root: { id: string; from: string }
  parts: { id: string; from: string; props: string }[]
  edges: string[]
  rows: PromptProp[]
  rendersPage: boolean
  sharedParts: string[]
  uiParts: string[]
  hasShared: boolean
  installed?: { dependencies: string[] }
  siblings: string[]
  frame?: string
  code: string
  fixtures: string[]
  fixturePackages: string[]
}

export interface RegistryItem {
  name: string
  type: string
  files: RegistryFile[]
  dependencies: string[]
  /** A block's assembly prompt, still written with the tc96-ui aliases. */
  prompt?: PromptSource
  $schema?: string
}
/** The tc96-mono layout: core, primitives, patterns and blocks, plus @tc96/utils. */
export const defaultConfig: InstallConfig = {
  aliases: {
    ui: '@tc96/primitives',
    utils: '@tc96/utils',
    hooks: '@tc96/primitives/hooks',
    lib: '@tc96/primitives/lib',
    helpers: '@tc96/core/helpers',
    patterns: '@tc96/patterns',
    blocks: '@tc96/blocks',
  },
  paths: {
    helpers: 'packages/core/src/helpers',
    blocks: 'packages/blocks/src',
  },
}
/** Registry file paths start with one of these folders. `core` is a module next to helpers. */
export const distributedLayers = ['helpers', 'blocks', 'core'] as const
type DistributedLayer = (typeof distributedLayers)[number]
const isDistributedLayer = (value: string): value is DistributedLayer =>
  distributedLayers.includes(value as DistributedLayer)
/** The alias an @tc96 import of the repo maps to, and the rest of the specifier. */
const coreModules = new Set(['property-tone', 'composer-query', 'vocabulary'])
/** Directory a core module is installed into: the parent of a helpers path that ends in /helpers. */
export function coreInstallPath(helpersPath: string) {
  return helpersPath.endsWith('/helpers')
    ? helpersPath.slice(0, -'/helpers'.length)
    : helpersPath
}
/** Package specifier for a core module, derived from the helpers alias. */
export function coreModuleSpecifier(name: string, helpersAlias: string) {
  const pkg = helpersAlias.endsWith('/helpers')
    ? helpersAlias.slice(0, -'/helpers'.length)
    : helpersAlias
  return `${pkg}/${name}`
}
/** The published package that delivers the ui and patterns layers. */
export const uiPackage = '@tc96/ui'
/** The entry every installed block imports ui components and patterns from. */
export const webEntry = `${uiPackage}/web`
const publishedEntry = /^@tc96\/ui\/(web|core|locales|tokens)(\/|\.css$|$)/
/** Layers @tc96/ui publishes: an import of them is rewritten to webEntry. */
const packageLayers = new Set<keyof Aliases>(['ui', 'hooks', 'lib', 'patterns'])
export function isPackageLayer(alias: keyof Aliases) {
  return packageLayers.has(alias)
}
export function repoImportAlias(
  specifier: string,
): { alias: keyof Aliases; rest: string } | undefined {
  if (publishedEntry.test(specifier)) return undefined
  if (specifier === '@tc96/utils' || specifier.startsWith('@tc96/utils/'))
    return { alias: 'utils', rest: specifier.slice('@tc96/utils'.length) }
  if (specifier === '@tc96/patterns' || specifier.startsWith('@tc96/patterns/'))
    return { alias: 'patterns', rest: specifier.slice('@tc96/patterns'.length) }
  if (specifier.startsWith('@tc96/blocks/'))
    return { alias: 'blocks', rest: specifier.slice('@tc96/blocks'.length) }
  if (
    specifier === '@tc96/core/helpers' ||
    specifier.startsWith('@tc96/core/helpers/')
  )
    return {
      alias: 'helpers',
      rest: specifier.slice('@tc96/core/helpers'.length),
    }
  const primitive = specifier.match(/^@tc96\/primitives(\/.*)?$/)
  if (primitive) {
    const body = primitive[1] ?? ''
    const [, layer = '', tail = ''] = body.match(/^\/([^/]+)(\/.*)?$/) ?? []
    if (layer === 'hooks' || layer === 'lib')
      return { alias: layer, rest: tail }
    return { alias: 'ui', rest: body }
  }
  const rest = specifier.match(/^@tc96\/ui(\/.*)$/)?.[1]
  if (!rest) return undefined
  const [, layer = '', tail = ''] = rest.match(/^\/([^/]+)(\/.*)?$/) ?? []
  if (
    layer === 'hooks' ||
    layer === 'lib' ||
    layer === 'patterns' ||
    layer === 'helpers' ||
    layer === 'blocks'
  )
    return { alias: layer, rest: tail }
  return { alias: 'ui', rest }
}
/** The refusal tc96 add prints for a name that is not a block. */
export function unknownBlockMessage(name: string) {
  const blocks = Object.hasOwn(replacedItems, name)
    ? replacedItems[name]
    : undefined
  return blocks
    ? `${name} was replaced by ${blocks.join(', ')}. Install with: tc96 add ${blocks.length > 1 ? '<name>' : blocks[0]}`
    : `Unknown block: ${name}`
}
export function selectItems(names: string[]): BlockName[] {
  if (!names.length) throw new Error('Choose at least one block.')
  return [
    ...new Set(
      names.flatMap((name) => {
        if (!isBlock(name)) throw new Error(unknownBlockMessage(name))
        return [name, ...((itemCompanions[name] ?? []) as BlockName[])]
      }),
    ),
  ]
}
/** An item of a layer @tc96/ui publishes, which tc96 add refuses. */
export interface PublishedItem {
  name: string
  layer: 'ui' | 'patterns'
  /** The entry of @tc96/ui that holds only this item. */
  subpath: string
  /** A name the item exports, shown in the import the refusal suggests. */
  example: string
}
/** The refusal tc96 add prints for an item of a published layer. */
export function publishedMessage(item: PublishedItem) {
  const kind = item.layer === 'ui' ? 'a ui component' : 'a pattern'
  return [
    `${item.name} is ${kind} published in ${uiPackage}; tc96 add installs only blocks and themes.`,
    `Add the package: bun add ${uiPackage}`,
    `Then import it: import { ${item.example} } from '${webEntry}' (or from '${item.subpath}').`,
  ].join('\n')
}
export function validateConfig(value: InstallConfig): InstallConfig {
  for (const name of aliasNames) {
    const alias = value.aliases?.[name]
    if (typeof alias !== 'string' || !/^[@#a-zA-Z]/.test(alias))
      throw new Error(`Invalid ${name} alias.`)
  }
  for (const name of [...pathNames, 'blocks'] as const) {
    const destination = value.paths?.[name]
    if (name === 'blocks' && destination === undefined) continue
    if (typeof destination !== 'string')
      throw new Error(`Invalid ${name} path.`)
    const path = normalize(destination).replaceAll('\\', '/')
    if (
      isAbsolute(path) ||
      path === '.' ||
      path.startsWith('../') ||
      path.includes('/node_modules/')
    ) {
      throw new Error(`${name} path must be inside the consumer workspace.`)
    }
  }
  return value
}
/** Fails when an item would ship the consumer's UI, its cn, or a theme. */
export function assertDistributable(item: RegistryItem) {
  for (const file of item.files) {
    const [layer = ''] = file.path.split('/')
    if (!isDistributedLayer(layer))
      throw new Error(
        `${item.name}: ${file.path} belongs to the consumer and is not distributed.`,
      )
    const theme = file.content.match(/:root|\.dark\b|@theme|@utility/)
    if (theme)
      throw new Error(
        `${item.name}: ${file.path} redefines the theme (${theme[0]}).`,
      )
  }
}
export function prepareItem(
  item: RegistryItem,
  configuration: InstallConfig,
): RegistryItem {
  const config = validateConfig(configuration)
  assertDistributable(item)
  const destinations: Record<DistributedLayer, string | undefined> = {
    helpers: config.paths.helpers,
    blocks: config.paths.blocks,
    core: coreInstallPath(config.paths.helpers),
  }
  return {
    ...item,
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    files: item.files.map((file) => {
      const [layer = '', ...suffix] = file.path.split('/')
      const destination = isDistributedLayer(layer)
        ? destinations[layer]
        : undefined
      if (!destination || !suffix.length || suffix.includes('..'))
        throw new Error(`Invalid registry path: ${file.path}`)
      return {
        ...file,
        content: rewriteRepoImports(file.path, file.content, config),
        type: 'registry:file',
        target: `~/${destination}/${suffix.join('/')}`,
      }
    }),
  }
}
/** The consumer's specifier for an @tc96 import of the repo; others are kept. */
export function rewriteRepoSpecifier(
  specifier: string,
  config: InstallConfig,
): string {
  const coreModule = specifier.match(/^@tc96\/core\/([^/]+)$/)?.[1]
  if (coreModule && coreModules.has(coreModule))
    return coreModuleSpecifier(coreModule, config.aliases.helpers)
  const match = repoImportAlias(specifier)
  if (!match) return specifier
  if (isPackageLayer(match.alias)) return webEntry
  return config.aliases[match.alias] + match.rest
}
/** The registry path of a module that ships in the core folder. */
function coreFolderModule(specifier: string): string | undefined {
  const [, layer, rest] =
    specifier.match(/^@tc96\/(core|locales)\/([^']+)$/) ?? []
  if (!rest) return undefined
  if (layer === 'locales') return `core/locales/${rest}`
  return coreModules.has(rest) ? `core/${rest}` : undefined
}
/** Files of the core folder reach each other by path, so the consumer's package needs no export for them. */
function besideCoreFile(path: string, specifier: string): string | undefined {
  const module = path.startsWith('core/') && coreFolderModule(specifier)
  if (!module) return undefined
  const beside = posix.relative(posix.dirname(path), module)
  return beside.startsWith('.') ? beside : `./${beside}`
}
function isRepoSpecifier(specifier: string) {
  if (repoImportAlias(specifier)) return true
  const coreModule = specifier.match(/^@tc96\/core\/([^/]+)$/)?.[1]
  return !!coreModule && coreModules.has(coreModule)
}
/** Rewrites every @tc96 import and export specifier of a module to the consumer's aliases. */
export function rewriteRepoImports(
  path: string,
  content: string,
  config: InstallConfig,
): string {
  const ast = ts.createSourceFile(path, content, ts.ScriptTarget.Latest, true)
  const edits: { start: number; end: number; value: string }[] = []
  function visit(node: ts.Node) {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier) &&
      (isRepoSpecifier(node.moduleSpecifier.text) ||
        besideCoreFile(path, node.moduleSpecifier.text))
    )
      edits.push({
        start: node.moduleSpecifier.getStart(ast) + 1,
        end: node.moduleSpecifier.getEnd() - 1,
        value:
          besideCoreFile(path, node.moduleSpecifier.text) ??
          rewriteRepoSpecifier(node.moduleSpecifier.text, config),
      })
    ts.forEachChild(node, visit)
  }
  visit(ast)
  let rewritten = content
  for (const edit of edits.sort((a, b) => b.start - a.start))
    rewritten =
      rewritten.slice(0, edit.start) + edit.value + rewritten.slice(edit.end)
  return rewritten
}
export function combineItems(items: RegistryItem[]): RegistryItem {
  const files = new Map<string, RegistryFile>()
  for (const item of items)
    for (const file of item.files) {
      const existing = files.get(file.path)
      if (existing && existing.content !== file.content)
        throw new Error(`Conflicting shared file: ${file.path}`)
      files.set(file.path, file)
    }
  return {
    name: 'tc96-selected-blocks',
    type: 'registry:block',
    files: [...files.values()].sort((a, b) => a.path.localeCompare(b.path)),
    dependencies: [
      ...new Set(items.flatMap((item) => item.dependencies)),
    ].sort(),
  }
}
