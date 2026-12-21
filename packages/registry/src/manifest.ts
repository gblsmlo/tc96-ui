import { isAbsolute, normalize } from 'node:path'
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
  'stats',
  'rich-text-editor',
  'state-surface',
  'settings',
  'chats-panel',
  'wizard',
  'flow-canvas',
  'flow-step-library',
  'flow-inspector',
  'chat-assistant',
  'chat-conversation',
  'list',
  'charts',
  'page',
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
  'record-dialog': 'record-dialog',
  'record-preview': 'record-preview',
  'record-group': 'record-group',
  'record-properties': 'record-properties',
  'record-status-list': 'status-list',
  widgets: 'widgets',
  stats: 'stats',
  charts: 'charts',
  'rich-text-editor': 'rich-text-editor',
  'state-surface': 'surfaces/state',
  settings: 'surfaces/settings',
  'chats-panel': 'chat/chats-panel',
  wizard: 'wizard',
  'flow-canvas': 'flow/canvas',
  'flow-step-library': 'flow/step-library',
  'flow-inspector': 'flow/inspector',
  'chat-assistant': 'chat/assistant',
  'chat-conversation': 'chat/conversation',
  list: 'list',
  page: 'page',
}
export const blockNames = [
  'app-shell-collapsible-sidebar',
  'app-shell-floating-sidebar',
  'app-shell-inset-sidebar',
  'app-shell-section-rail',
  'login-1',
  'login-2',
  'otp-1',
  'signup-1',
  'signup-2',
  'reset-password-1',
  'reset-password-2',
  'forgot-password-1',
  'forgot-password-2',
  'flow-1',
  'flow-2',
  'settings-account-1',
  'settings-preference-1',
  'settings-preference-2',
  'settings-preference-3',
  'settings-workspace-1',
  'settings-workspace-2',
  'settings-catalog-1',
  'settings-catalog-2',
  'settings-catalog-3',
  'settings-catalog-4',
  'settings-catalog-5',
  'settings-catalog-6',
  'settings-catalog-7',
  'settings-catalog-8',
  'settings-catalog-9',
  'settings-catalog-10',
  'settings-security-1',
  'settings-role-permission-1',
  'settings-integration-1',
  'settings-notification-channel-1',
  'settings-integration-2',
  'settings-integration-3',
  'settings-integration-4',
  'settings-integration-5',
  'settings-integration-6',
  'settings-integration-7',
  'settings-integration-8',
  'settings-account-2',
  'settings-account-3',
  'settings-account-4',
  'stats-1',
  'stats-2',
  'stats-3',
  'stats-4',
  'stats-5',
  'stats-6',
  'stats-7',
  'stats-finance',
  'card-1',
  'card-2',
  'card-3',
  'card-4',
  'card-5',
  'card-6',
  'card-7',
  'card-8',
  'card-9',
  'list-1',
  'list-2',
  'list-3',
  'list-4',
  'list-5',
  'list-6',
  'empty-state-1',
  'empty-state-2',
  'empty-state-3',
  'empty-state-4',
  'empty-state-5',
  'empty-state-6',
  'timeline-1',
  'timeline-2',
  'timeline-3',
  'timeline-4',
  'navbar-1',
  'navbar-2',
  'navbar-3',
  'navbar-4',
  'navbar-5',
  'navbar-6',
  'navbar-7',
  'navbar-8',
  'navbar-9',
  'navbar-10',
  'navbar-11',
  'navbar-12',
  'rich-text-editor-1',
  'rich-text-editor-2',
  'rich-text-editor-3',
  'rich-text-editor-4',
  'rich-text-editor-5',
  'onboarding-1',
  'onboarding-2',
  'onboarding-3',
  'dashboard-1',
  'dashboard-2',
  'dashboard-3',
  'dashboard-4',
  'login-3',
  'login-4',
  'login-5',
  'login-6',
  'login-7',
  'login-8',
  'login-9',
  'login-10',
  'signup-3',
  'signup-6',
  'reset-password-6',
  'forgot-password-6',
  'magic-link-6',
  'flow-3',
  'flow-4',
  'ai-chat-1',
  'support',
  'team',
  'revenue',
  'inventory',
  'projects',
  'tasks',
  'marketing',
  'finance',
  'legal',
  'inbox-1',
  'crm',
  'dashboard-7',
  'dashboard-6',
  'dashboard-5',
  'document-1',
  'document-2',
  'calendar-1',
  'record-dialog-calendar-1',
  'record-dialog-3',
  'record-dialog-4',
  'record-dialog-document-1',
  'record-dialog-document-2',
  'record-dialog-document-3',
  'record-dialog-legal',
  'record-dialog-finance-1',
  'record-dialog-finance-2',
  'record-dialog-finance-3',
  'record-dialog-finance-4',
  'record-dialog-finance-5',
  'record-dialog-finance-6',
  'record-dialog-finance-7',
  'record-dialog-7',
  'record-dialog-task-1',
  'record-dialog-task-2',
  'record-group-1',
  'record-group-2',
  'record-group-3',
  'record-preview-1',
  'record-preview-2',
  'record-preview-3',
  'record-properties-calendar',
  'record-properties-contacts',
  'record-properties-leads',
  'record-properties-legal',
  'record-properties-notes',
  'record-properties-projects',
  'view-settings-1',
  'view-settings-2',
  'view-settings-3',
  'view-settings-4',
  'view-settings-5',
  'layout-1',
  'layout-2',
  'layout-3',
  'layout-4',
  'layout-5',
  'single-shell-1',
] as const
export type BlockName = (typeof blockNames)[number]
/** Folder under packages/blocks/src; the consumer receives it without the category. */
export const blockSources: Record<BlockName, string> = {
  'app-shell-collapsible-sidebar':
    'application/shell/app-shell-collapsible-sidebar',
  'app-shell-floating-sidebar': 'application/shell/app-shell-floating-sidebar',
  'app-shell-inset-sidebar': 'application/shell/app-shell-inset-sidebar',
  'app-shell-section-rail': 'application/shell/app-shell-section-rail',
  'login-1': 'application/auth/login-1',
  'login-2': 'application/auth/login-2',
  'otp-1': 'application/auth/otp-1',
  'signup-1': 'application/auth/signup-1',
  'signup-2': 'application/auth/signup-2',
  'reset-password-1': 'application/auth/reset-password-1',
  'reset-password-2': 'application/auth/reset-password-2',
  'forgot-password-1': 'application/auth/forgot-password-1',
  'forgot-password-2': 'application/auth/forgot-password-2',
  'flow-1': 'application/flow/flow-1',
  'flow-2': 'application/flow/flow-2',
  'settings-account-1': 'application/settings/account/settings-account-1',
  'settings-preference-1':
    'application/settings/preference/settings-preference-1',
  'settings-preference-2':
    'application/settings/preference/settings-preference-2',
  'settings-preference-3':
    'application/settings/preference/settings-preference-3',
  'settings-workspace-1': 'application/settings/workspace/settings-workspace-1',
  'settings-workspace-2': 'application/settings/workspace/settings-workspace-2',
  'settings-catalog-1': 'application/settings/catalog/settings-catalog-1',
  'settings-catalog-2': 'application/settings/catalog/settings-catalog-2',
  'settings-catalog-3': 'application/settings/catalog/settings-catalog-3',
  'settings-catalog-4': 'application/settings/catalog/settings-catalog-4',
  'settings-catalog-5': 'application/settings/catalog/settings-catalog-5',
  'settings-catalog-6': 'application/settings/catalog/settings-catalog-6',
  'settings-catalog-7': 'application/settings/catalog/settings-catalog-7',
  'settings-catalog-8': 'application/settings/catalog/settings-catalog-8',
  'settings-catalog-9': 'application/settings/catalog/settings-catalog-9',
  'settings-catalog-10': 'application/settings/catalog/settings-catalog-10',
  'settings-security-1': 'application/settings/security/settings-security-1',
  'settings-role-permission-1':
    'application/settings/role-permission/settings-role-permission-1',
  'settings-integration-1':
    'application/settings/integration/settings-integration-1',
  'settings-notification-channel-1':
    'application/settings/notification-channel/settings-notification-channel-1',
  'settings-integration-2':
    'application/settings/integration/settings-integration-2',
  'settings-integration-3':
    'application/settings/integration/settings-integration-3',
  'settings-integration-4':
    'application/settings/integration/settings-integration-4',
  'settings-integration-5':
    'application/settings/integration/settings-integration-5',
  'settings-integration-6':
    'application/settings/integration/settings-integration-6',
  'settings-integration-7':
    'application/settings/integration/settings-integration-7',
  'settings-integration-8':
    'application/settings/integration/settings-integration-8',
  'settings-account-2': 'application/settings/account/settings-account-2',
  'settings-account-3': 'application/settings/account/settings-account-3',
  'settings-account-4': 'application/settings/account/settings-account-4',
  'stats-1': 'application/stats/stats-1',
  'stats-2': 'application/stats/stats-2',
  'stats-3': 'application/stats/stats-3',
  'stats-4': 'application/stats/stats-4',
  'stats-5': 'application/stats/stats-5',
  'stats-6': 'application/stats/stats-6',
  'stats-7': 'application/stats/stats-7',
  'stats-finance': 'application/stats/finance',
  'card-1': 'application/card/card-1',
  'card-2': 'application/card/card-2',
  'card-3': 'application/card/card-3',
  'card-4': 'application/card/card-4',
  'card-5': 'application/card/card-5',
  'card-6': 'application/card/card-6',
  'card-7': 'application/card/card-7',
  'card-8': 'application/card/card-8',
  'card-9': 'application/card/card-9',
  'list-1': 'application/list/list-1',
  'list-2': 'application/list/list-2',
  'list-3': 'application/list/list-3',
  'list-4': 'application/list/list-4',
  'list-5': 'application/list/list-5',
  'list-6': 'application/list/list-6',
  'empty-state-1': 'application/empty-state/empty-state-1',
  'empty-state-2': 'application/empty-state/empty-state-2',
  'empty-state-3': 'application/empty-state/empty-state-3',
  'empty-state-4': 'application/empty-state/empty-state-4',
  'empty-state-5': 'application/empty-state/empty-state-5',
  'empty-state-6': 'application/empty-state/empty-state-6',
  'timeline-1': 'application/timeline/timeline-1',
  'timeline-2': 'application/timeline/timeline-2',
  'timeline-3': 'application/timeline/timeline-3',
  'timeline-4': 'application/timeline/timeline-4',
  'navbar-1': 'application/navbar/navbar-1',
  'navbar-2': 'application/navbar/navbar-2',
  'navbar-3': 'application/navbar/navbar-3',
  'navbar-4': 'application/navbar/navbar-4',
  'navbar-5': 'application/navbar/navbar-5',
  'navbar-6': 'application/navbar/navbar-6',
  'navbar-7': 'application/navbar/navbar-7',
  'navbar-8': 'application/navbar/navbar-8',
  'navbar-9': 'application/navbar/navbar-9',
  'navbar-10': 'application/navbar/navbar-10',
  'navbar-11': 'application/navbar/navbar-11',
  'navbar-12': 'application/navbar/navbar-12',
  'rich-text-editor-1': 'application/rich-text-editor/rich-text-editor-1',
  'rich-text-editor-2': 'application/rich-text-editor/rich-text-editor-2',
  'rich-text-editor-3': 'application/rich-text-editor/rich-text-editor-3',
  'rich-text-editor-4': 'application/rich-text-editor/rich-text-editor-4',
  'rich-text-editor-5': 'application/rich-text-editor/rich-text-editor-5',
  'onboarding-1': 'application/onboarding/onboarding-1',
  'onboarding-2': 'application/onboarding/onboarding-2',
  'onboarding-3': 'application/onboarding/onboarding-3',
  'dashboard-1': 'application/dashboard/dashboard-1',
  'dashboard-2': 'application/dashboard/dashboard-2',
  'dashboard-3': 'application/dashboard/dashboard-3',
  'dashboard-4': 'application/dashboard/dashboard-4',
  'login-3': 'application/auth/login-3',
  'login-4': 'application/auth/login-4',
  'login-5': 'application/auth/login-5',
  'login-6': 'application/auth/login-6',
  'login-7': 'application/auth/login-7',
  'login-8': 'application/auth/login-8',
  'login-9': 'application/auth/login-9',
  'login-10': 'application/auth/login-10',
  'signup-3': 'application/auth/signup-3',
  'signup-6': 'application/auth/signup-6',
  'reset-password-6': 'application/auth/reset-password-6',
  'forgot-password-6': 'application/auth/forgot-password-6',
  'magic-link-6': 'application/auth/magic-link-6',
  'flow-3': 'application/flow/flow-3',
  'flow-4': 'application/flow/flow-4',
  'ai-chat-1': 'ai-agents/ai-chat/ai-chat-1',
  support: 'data/support',
  team: 'data/team',
  revenue: 'data/revenue',
  inventory: 'data/inventory',
  projects: 'data/projects',
  tasks: 'data/tasks',
  marketing: 'data/marketing',
  finance: 'data/finance',
  legal: 'data/legal',
  'inbox-1': 'data/inbox-1',
  crm: 'data/crm',
  'dashboard-7': 'application/dashboard/dashboard-7',
  'dashboard-6': 'application/dashboard/dashboard-6',
  'dashboard-5': 'application/dashboard/dashboard-5',
  'document-1': 'data/document-1',
  'document-2': 'data/document-2',
  'calendar-1': 'data/calendar-1',
  'record-dialog-calendar-1':
    'application/record-dialog/record-dialog-calendar-1',
  'record-dialog-3': 'application/record-dialog/record-dialog-3',
  'record-dialog-4': 'application/record-dialog/record-dialog-4',
  'record-dialog-document-1':
    'application/record-dialog/record-dialog-document-1',
  'record-dialog-document-2':
    'application/record-dialog/record-dialog-document-2',
  'record-dialog-document-3':
    'application/record-dialog/record-dialog-document-3',
  'record-dialog-legal': 'application/record-dialog/legal',
  'record-dialog-finance-1':
    'application/record-dialog/record-dialog-finance-1',
  'record-dialog-finance-2':
    'application/record-dialog/record-dialog-finance-2',
  'record-dialog-finance-3':
    'application/record-dialog/record-dialog-finance-3',
  'record-dialog-finance-4':
    'application/record-dialog/record-dialog-finance-4',
  'record-dialog-finance-5':
    'application/record-dialog/record-dialog-finance-5',
  'record-dialog-finance-6':
    'application/record-dialog/record-dialog-finance-6',
  'record-dialog-finance-7':
    'application/record-dialog/record-dialog-finance-7',
  'record-dialog-7': 'application/record-dialog/record-dialog-7',
  'record-dialog-task-1': 'application/record-dialog/record-dialog-task-1',
  'record-dialog-task-2': 'application/record-dialog/record-dialog-task-2',
  'record-group-1': 'application/record-group/record-group-1',
  'record-group-2': 'application/record-group/record-group-2',
  'record-group-3': 'application/record-group/record-group-3',
  'record-preview-1': 'application/record-preview/record-preview-1',
  'record-preview-2': 'application/record-preview/record-preview-2',
  'record-preview-3': 'application/record-preview/record-preview-3',
  'record-properties-calendar': 'application/record-properties/calendar',
  'record-properties-contacts': 'application/record-properties/contacts',
  'record-properties-leads': 'application/record-properties/leads',
  'record-properties-legal': 'application/record-properties/legal',
  'record-properties-notes': 'application/record-properties/notes',
  'record-properties-projects': 'application/record-properties/projects',
  'view-settings-1': 'application/view-settings/view-settings-1',
  'view-settings-2': 'application/view-settings/view-settings-2',
  'view-settings-3': 'application/view-settings/view-settings-3',
  'view-settings-4': 'application/view-settings/view-settings-4',
  'view-settings-5': 'application/view-settings/view-settings-5',
  'layout-1': 'application/layout/layout-1',
  'layout-2': 'application/layout/layout-2',
  'layout-3': 'application/layout/layout-3',
  'layout-4': 'application/layout/layout-4',
  'layout-5': 'application/layout/layout-5',
  'single-shell-1': 'application/single-shell/single-shell-1',
}
export type ItemName = PatternName | BlockName
/** Areas under packages/patterns/src that ship with an item no file of it imports. */
export const itemAreas: Partial<Record<ItemName, string[]>> = {
  collection: ['collection-toolbar', 'collection-pagination'],
}
/** Items installed together with an item, because a block may not import another block. */
export const itemCompanions: Partial<Record<ItemName, ItemName[]>> = {
  'calendar-1': ['record-dialog-calendar-1'],
  finance: [
    'record-dialog-finance-1',
    'record-dialog-finance-2',
    'record-dialog-finance-3',
    'record-dialog-finance-4',
    'record-dialog-finance-5',
    'record-dialog-finance-6',
    'record-dialog-finance-7',
  ],
  legal: ['record-dialog-legal'],
  tasks: ['record-dialog-task-1'],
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
 * Directories the aliases resolve to. ui, hooks and lib receive the missing
 * ui components; helpers and patterns receive the patterns.
 */
export const pathNames = ['ui', 'hooks', 'lib', 'helpers', 'patterns'] as const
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
/** How to assemble one pattern item: its graphs and a reference story's code. */
export interface Assembly {
  item: string
  graphs: CompositionGraph[]
  reference: { story: string; code: string }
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
  kind: 'pattern' | 'block' | 'template'
  name: string
  goal: string
  folder: string
  root: { id: string; from: string }
  parts: { id: string; from: string; props: string }[]
  edges: string[]
  decomposition: string[]
  rows: PromptProp[]
  rendersPage: boolean
  sharedParts: string[]
  uiParts: string[]
  hasShared: boolean
  installed?: { dependencies: string[]; registryDependencies: string[] }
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
  /** ui components, as @ui/<item>; the CLI installs the missing ones. */
  registryDependencies?: string[]
  assemblies?: Assembly[]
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
    ui: 'packages/primitives/src/components',
    hooks: 'packages/primitives/src/hooks',
    lib: 'packages/primitives/src/lib',
    helpers: 'packages/core/src/helpers',
    patterns: 'packages/patterns/src',
    blocks: 'packages/blocks/src',
  },
}
/** Registry file paths start with one of these folders. `core` is a module next to helpers. */
export const distributedLayers = [
  'patterns',
  'helpers',
  'blocks',
  'core',
] as const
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
export function repoImportAlias(
  specifier: string,
): { alias: keyof Aliases; rest: string } | undefined {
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
export function selectItems(names: string[]): ItemName[] {
  if (!names.length) throw new Error('Choose at least one pattern or block.')
  return [
    ...new Set(
      names.flatMap((name) => {
        const resolved = name === 'view' ? 'collection' : name
        if (
          !patternNames.includes(resolved as PatternName) &&
          !isBlock(resolved)
        )
          throw new Error(`Unknown pattern or block: ${name}`)
        const item = resolved as ItemName
        return [item, ...(itemCompanions[item] ?? [])]
      }),
    ),
  ]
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
// The block category organizes the repo and Storybook; the consumer gets <group>/<block>.
const withoutBlockCategory = (rest: string) => rest.replace(/^\/[^/]+/, '')
export function prepareItem(
  item: RegistryItem,
  configuration: InstallConfig,
): RegistryItem {
  const config = validateConfig(configuration)
  assertDistributable(item)
  const destinations: Record<DistributedLayer, string | undefined> = {
    patterns: config.paths.patterns,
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
        target: `~/${destination}/${(layer === 'blocks' ? suffix.slice(1) : suffix).join('/')}`,
      }
    }),
    ...(item.assemblies
      ? {
          assemblies: item.assemblies.map((assembly) => ({
            ...assembly,
            graphs: assembly.graphs.map((graph) => ({
              ...graph,
              nodes: graph.nodes.map((node) => ({
                ...node,
                from: rewriteRepoSpecifier(node.from, config),
              })),
            })),
            reference: {
              ...assembly.reference,
              code: rewriteRepoImports(
                `${assembly.item}.tsx`,
                assembly.reference.code,
                config,
              ),
            },
          })),
        }
      : {}),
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
  return (
    config.aliases[match.alias] +
    (match.alias === 'blocks' ? withoutBlockCategory(match.rest) : match.rest)
  )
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
      isRepoSpecifier(node.moduleSpecifier.text)
    )
      edits.push({
        start: node.moduleSpecifier.getStart(ast) + 1,
        end: node.moduleSpecifier.getEnd() - 1,
        value: rewriteRepoSpecifier(node.moduleSpecifier.text, config),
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
    name: 'tc96-selected-patterns',
    type: 'registry:block',
    files: [...files.values()].sort((a, b) => a.path.localeCompare(b.path)),
    dependencies: [
      ...new Set(items.flatMap((item) => item.dependencies)),
    ].sort(),
    registryDependencies: [
      ...new Set(items.flatMap((item) => item.registryDependencies ?? [])),
    ].sort(),
    ...(items.some((item) => item.assemblies?.length)
      ? {
          assemblies: [
            ...new Map(
              items
                .flatMap((item) => item.assemblies ?? [])
                .map((assembly) => [assembly.item, assembly]),
            ).values(),
          ].sort((a, b) => a.item.localeCompare(b.item)),
        }
      : {}),
  }
}
export function uiDependency(item: string) {
  return `@ui/${item}`
}
// The consumer owns its ui components, customized or not: the ones it
// already has are left out, so only the missing ones are installed.
export function omitInstalled(
  item: RegistryItem,
  installed: (component: string) => boolean,
): RegistryItem {
  return {
    ...item,
    registryDependencies: (item.registryDependencies ?? []).filter(
      (dependency) => {
        const [, component] = dependency.match(/^@ui\/(.+)$/) ?? []
        return !component || !installed(component)
      },
    ),
  }
}
