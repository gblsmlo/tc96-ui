import { beforeAll, expect, test } from 'bun:test'
import { type SpawnSyncReturns, spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import {
  assertDistributable,
  blockNames,
  blockSources,
  combineItems,
  defaultConfig,
  type InstallConfig,
  isBlock,
  itemCompanions,
  omitInstalled,
  type PatternName,
  patternNames,
  prepareItem,
  type RegistryItem,
  selectItems,
  validateConfig,
} from './manifest'

const config: InstallConfig = {
  aliases: {
    ui: '@consumer/visual',
    utils: '@consumer/helpers/cn',
    hooks: '@consumer/visual/hooks',
    lib: '@consumer/visual/lib',
    helpers: '@consumer/toolkit',
    patterns: '@consumer/patterns',
    blocks: '@consumer/blocks',
  },
  paths: {
    ui: 'packages/visual/src',
    hooks: 'packages/visual/src/hooks',
    lib: 'packages/visual/src/lib',
    helpers: 'packages/toolkit/src',
    patterns: 'packages/patterns/src',
    blocks: 'apps/web/src/blocks',
  },
}

let build: SpawnSyncReturns<Buffer>

beforeAll(() => {
  build = spawnSync(
    process.execPath,
    ['packages/registry/src/build-registry.ts'],
    { cwd: resolve(import.meta.dir, '../../..') },
  )
}, 60_000)

function item(path: string, content: string): RegistryItem {
  return {
    name: 'proof',
    type: 'registry:block',
    files: [{ path, type: 'registry:file', content }],
    dependencies: [],
  }
}

test('selects several patterns once and maps legacy view to collection', () => {
  expect(selectItems(['view', 'properties', 'collection'])).toEqual([
    'collection',
    'properties',
  ])
})
test('accepts the migrated checklist pattern', () => {
  expect(selectItems(['checklist', 'checklist'])).toEqual(['checklist'])
})
test('accepts the state-surface pattern', () => {
  expect(selectItems(['state-surface'])).toEqual(['state-surface'])
})
test('accepts the settings pattern', () => {
  expect(selectItems(['settings'])).toEqual(['settings'])
})
test('accepts the chats-panel pattern', () => {
  expect(selectItems(['chats-panel'])).toEqual(['chats-panel'])
})
test('accepts the wizard pattern', () => {
  expect(selectItems(['wizard'])).toEqual(['wizard'])
})
test('accepts the widgets pattern', () => {
  expect(selectItems(['widgets'])).toEqual(['widgets'])
})
test('accepts blocks next to patterns', () => {
  expect(
    selectItems([
      'app-shell-collapsible-sidebar',
      'widgets',
      'app-shell-collapsible-sidebar',
    ]),
  ).toEqual(['app-shell-collapsible-sidebar', 'widgets'])
})
test('installs the legal record dialog with the legal block', () => {
  expect(selectItems(['legal'])).toEqual(['legal', 'record-dialog-legal'])
})
test('installs the finance record dialogs with the finance block', () => {
  expect(selectItems(['finance'])).toEqual([
    'finance',
    'record-dialog-finance-1',
    'record-dialog-finance-2',
    'record-dialog-finance-3',
    'record-dialog-finance-4',
    'record-dialog-finance-5',
    'record-dialog-finance-6',
    'record-dialog-finance-7',
  ])
})
test('installs the tasks record dialog with the tasks block', () => {
  expect(selectItems(['tasks'])).toEqual(['tasks', 'record-dialog-task-1'])
})
test('installs each domain block with its own record dialog', () => {
  expect(selectItems(['legal', 'finance'])).toEqual([
    'legal',
    'record-dialog-legal',
    'finance',
    'record-dialog-finance-1',
    'record-dialog-finance-2',
    'record-dialog-finance-3',
    'record-dialog-finance-4',
    'record-dialog-finance-5',
    'record-dialog-finance-6',
    'record-dialog-finance-7',
  ])
})
test('lists a companion once when it is also named', () => {
  expect(selectItems(['record-dialog-legal', 'legal'])).toEqual([
    'record-dialog-legal',
    'legal',
  ])
})
test('names only known items as companions', () => {
  const known = (name: string) =>
    isBlock(name) || patternNames.includes(name as PatternName)
  for (const [item, companions] of Object.entries(itemCompanions)) {
    expect(known(item)).toBe(true)
    for (const companion of companions ?? [])
      expect(known(companion)).toBe(true)
  }
})
test('maps block files and imports to the blocks destination', () => {
  const result = prepareItem(
    item(
      'blocks/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx',
      'import { Sidebar } from "@tc96/ui/sidebar"\nimport { ProgressRing } from "@tc96/ui/patterns/widgets/shared/progress-ring"\nimport { NavMain } from "@tc96/ui/blocks/application/shell/shared/nav-main"\n',
    ),
    config,
  )
  expect(result.files[0]).toMatchObject({
    target:
      '~/apps/web/src/blocks/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx',
    content:
      'import { Sidebar } from "@consumer/visual/sidebar"\nimport { ProgressRing } from "@consumer/patterns/widgets/shared/progress-ring"\nimport { NavMain } from "@consumer/blocks/shell/shared/nav-main"\n',
  })
  const built = prepareItem(
    item(
      'blocks/application/shell/app-shell-collapsible-sidebar/app-shell-collapsible-sidebar.tsx',
      'import { ProgressRing } from "@tc96/ui/patterns/widgets/shared/progress-ring"\n',
    ),
    defaultConfig,
  )
  expect(prepareItem(built, config).files[0]?.content).toBe(
    'import { ProgressRing } from "@consumer/patterns/widgets/shared/progress-ring"\n',
  )
  expect(() =>
    prepareItem(
      item(
        'blocks/application/shell/app-shell-collapsible-sidebar/index.ts',
        '',
      ),
      {
        ...config,
        paths: { ...config.paths, blocks: undefined },
      },
    ),
  ).toThrow('Invalid registry path')
})
test('rejects unknown or excluded patterns', () => {
  expect(() => selectItems(['filter-builder'])).toThrow(
    'Unknown pattern or block',
  )
  expect(() => selectItems(['detail-sheet'])).toThrow('Unknown pattern')
  expect(() => selectItems([])).toThrow('Choose')
})
test('maps destinations and imports without corrupting arbitrary string contents', () => {
  const result = prepareItem(
    {
      name: 'proof',
      type: 'registry:block',
      files: [
        {
          path: 'patterns/collection/proof.ts',
          type: 'registry:file',
          content:
            'import { Button } from "@tc96/ui/button"\nconst text = "@tc96/ui/button"\n',
        },
      ],
      dependencies: [],
    },
    config,
  )
  expect(result.files[0]?.target).toBe(
    '~/packages/patterns/src/collection/proof.ts',
  )
  expect(result.files[0]?.content).toContain('from "@consumer/visual/button"')
  expect(result.files[0]?.content).toContain('const text = "@tc96/ui/button"')
})
test('rejects files of the removed elements package', () => {
  expect(() =>
    prepareItem(
      item('elements/src/text.tsx', 'export const text = 1\n'),
      config,
    ),
  ).toThrow('belongs to the consumer and is not distributed')
})
test('maps the text import to the consumer ui alias', () => {
  const result = prepareItem(
    item(
      'patterns/shared/toolbar.tsx',
      'import { Text } from "@tc96/ui/text"\n',
    ),
    config,
  )
  expect(result.files[0]?.content).toContain('from "@consumer/visual/text"')
})
test('maps helpers files and imports to the helpers destination', () => {
  const result = prepareItem(
    {
      name: 'proof',
      type: 'registry:block',
      files: [
        {
          path: 'helpers/format.ts',
          type: 'registry:file',
          content: 'export const formatAmount = 1\n',
        },
        {
          path: 'patterns/widgets/index.ts',
          type: 'registry:file',
          content: 'export { formatAmount } from "@tc96/ui/helpers/format"\n',
        },
      ],
      dependencies: [],
    },
    config,
  )
  expect(result.files[0]?.target).toBe('~/packages/toolkit/src/format.ts')
  expect(result.files[1]?.content).toContain('from "@consumer/toolkit/format"')
})
test('rewrites ui and utils imports to the consumer aliases', () => {
  const result = prepareItem(
    item(
      'patterns/shared/toolbar.tsx',
      'import { Button } from "@tc96/ui/button"\nimport { cn } from "@tc96/utils"\n',
    ),
    config,
  )
  expect(result.files[0]?.content).toBe(
    'import { Button } from "@consumer/visual/button"\nimport { cn } from "@consumer/helpers/cn"\n',
  )
})
test('refuses to distribute ui or utils files', () => {
  for (const path of [
    'components/button.tsx',
    'hooks/use-x.ts',
    'utils/src/index.ts',
  ])
    expect(() => prepareItem(item(path, 'export {}\n'), config)).toThrow(
      'belongs to the consumer and is not distributed',
    )
})
test('refuses to distribute a theme', () => {
  for (const token of [
    ':root {}',
    '.dark {}',
    '@theme inline {}',
    '@utility x {}',
  ])
    expect(() =>
      assertDistributable(item('patterns/views/global.css', token)),
    ).toThrow('redefines the theme')
  expect(() =>
    assertDistributable(
      item('patterns/views/list.tsx', 'const c = "dark:bg-muted"\n'),
    ),
  ).not.toThrow()
})
test('requires every alias and both destination paths', () => {
  expect(() =>
    validateConfig({
      ...config,
      aliases: { ...config.aliases, helpers: undefined },
    } as unknown as InstallConfig),
  ).toThrow('Invalid helpers alias')
  expect(() =>
    validateConfig({
      ...config,
      paths: { ...config.paths, helpers: '../outside' },
    }),
  ).toThrow('helpers path must be inside the consumer workspace')
})
test('ignores an elements alias or path left over in the config', () => {
  expect(() =>
    validateConfig({
      aliases: { ...config.aliases, elements: '@consumer/atoms' },
      paths: { ...config.paths, elements: 'packages/atoms/src' },
    } as unknown as InstallConfig),
  ).not.toThrow()
})
test('combines COSS dependencies and leaves out the installed ones', () => {
  const combined = combineItems([
    {
      ...item('patterns/a.ts', ''),
      registryDependencies: ['@ui/menu', '@ui/button'],
    },
    {
      ...item('patterns/b.ts', ''),
      registryDependencies: ['@ui/button', '@ui/empty'],
    },
  ])
  expect(combined.registryDependencies).toEqual([
    '@ui/button',
    '@ui/empty',
    '@ui/menu',
  ])
  const installed = new Set(['button', 'menu'])
  expect(
    omitInstalled(combined, (component) => installed.has(component))
      .registryDependencies,
  ).toEqual(['@ui/empty'])
})

test('builds the record-preview item with COSS-only dependencies and no test files', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/record-preview.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('record-preview')
  expect(item.registryDependencies?.length).toBeGreaterThan(0)
  for (const dependency of item.registryDependencies ?? [])
    expect(dependency.startsWith('@ui/')).toBe(true)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
  expect(() =>
    readFileSync(join(root, 'dist/registry/detail-sheet.json'), 'utf8'),
  ).toThrow()
})

test('builds the record-group item shipping the properties catalog it imports by path', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/record-group.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('record-group')
  expect(paths).toContain('patterns/properties/shared/property-catalog.ts')
  expect(item.registryDependencies).toContain('@ui/card')
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
  expect(
    item.registryDependencies?.every((dependency) =>
      dependency.startsWith('@ui/'),
    ),
  ).toBe(true)
})

test('builds the record-dialog item shipping the headline and create-more parts', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/record-dialog.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(paths).toContain(
    'patterns/record-dialog/composition/record-dialog/record-dialog-headline.tsx',
  )
  expect(paths).toContain(
    'patterns/record-dialog/composition/record-dialog/record-dialog-create-more.tsx',
  )
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/field',
      '@ui/input',
      '@ui/switch',
      '@ui/textarea',
    ]),
  )
})

test('builds the state-surface item with COSS-only dependencies and no test files', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/state-surface.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('state-surface')
  expect(item.registryDependencies?.length).toBeGreaterThan(0)
  expect(
    item.registryDependencies?.every((dependency) =>
      dependency.startsWith('@ui/'),
    ),
  ).toBe(true)
  expect(item.registryDependencies).toContain('@ui/icon-frame')
  expect(paths.some((path) => path.startsWith('elements/'))).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the settings item depending on the ui Text and shipping no test files', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/settings.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('settings')
  expect(item.registryDependencies).toEqual([
    '@ui/card',
    '@ui/collapsible',
    '@ui/input',
    '@ui/select',
    '@ui/switch',
    '@ui/text',
    '@ui/vocabulary',
  ])
  expect(paths.some((path) => path.startsWith('elements/'))).toBe(false)
  expect(paths).toContain('patterns/surfaces/settings/index.ts')
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the chats-panel item from the chat folder with COSS-only dependencies', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/chats-panel.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('chats-panel')
  expect(item.registryDependencies).toEqual([
    '@ui/badge',
    '@ui/card',
    '@ui/scroll-area',
    '@ui/skeleton',
  ])
  expect(item.dependencies).toContain('@thesvg/icons@3.4.1')
  expect(paths).toContain('patterns/chat/chats-panel/index.ts')
  expect(paths.every((path) => path.startsWith('patterns/chat/'))).toBe(true)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the chat-conversation item from its folder with motion and its ui dependencies', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/chat-conversation.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('chat-conversation')
  expect(item.registryDependencies).toEqual([
    '@ui/button',
    '@ui/collapsible',
    '@ui/empty',
    '@ui/menu',
    '@ui/popover',
    '@ui/scroll-area',
    '@ui/skeleton',
    '@ui/toggle',
    '@ui/toolbar',
    '@ui/tooltip',
  ])
  expect(item.dependencies).toContain('motion@14.0.0')
  expect(paths).toContain('patterns/chat/conversation/index.ts')
  expect(paths).toContain('patterns/chat/conversation/hooks/use-chat-scroll.ts')
  expect(
    paths.every((path) => path.startsWith('patterns/chat/conversation/')),
  ).toBe(true)
})

test('builds the chat-assistant item with the chat conversation and composer patterns', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/chat-assistant.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('chat-assistant')
  expect(item.registryDependencies).toEqual([
    '@ui/badge',
    '@ui/button',
    '@ui/card',
    '@ui/composer-editor',
    '@ui/scroll-area',
    '@ui/tooltip',
  ])
  expect(item.dependencies).toContain('motion@14.0.0')
  expect(paths).toContain('patterns/chat/assistant/index.ts')
  expect(paths).toContain('patterns/chat/conversation/chat-message.tsx')
  expect(paths).toContain('patterns/composer/index.ts')
  expect(
    paths.every(
      (path) =>
        path.startsWith('patterns/chat/') ||
        path.startsWith('patterns/composer/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the wizard item from its folder with IconFrame and COSS as ui dependencies', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/wizard.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('wizard')
  expect(item.registryDependencies).toEqual([
    '@ui/button',
    '@ui/card',
    '@ui/icon-frame',
  ])
  expect(paths).toContain('patterns/wizard/index.ts')
  expect(paths.every((path) => path.startsWith('patterns/wizard/'))).toBe(true)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('lists every block folder in blockSources', () => {
  const root = resolve(import.meta.dir, '../../..')
  const folders = [
    '*/*/*/index.ts',
    'application/settings/*/*/index.ts',
    '*/*/index.ts',
  ]
    .flatMap((pattern) => [
      ...new Bun.Glob(pattern).scanSync(join(root, 'packages/blocks/src')),
    ])
    .map((path) => path.replace(/\/index\.ts$/, ''))
    .filter((path) => !path.endsWith('/shared'))
    .sort()
  expect(folders).toEqual(Object.values(blockSources).sort())
  expect(Object.keys(blockSources).sort()).toEqual([...blockNames].sort())
})

test('builds flow-canvas with the d3-hierarchy version of the patterns and no React Flow in the other flow items', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const read = (name: string): RegistryItem =>
    JSON.parse(readFileSync(join(root, `dist/registry/${name}.json`), 'utf8'))
  const canvas = read('flow-canvas')
  expect(canvas.dependencies).toContain('d3-hierarchy@3.1.2')
  for (const name of ['flow-step-library', 'flow-inspector', 'chat-assistant'])
    expect(
      read(name).dependencies.some((dependency) =>
        dependency.startsWith('@xyflow/react@'),
      ),
    ).toBe(false)
})

test('builds flow-canvas with @xyflow/react@12.12.0 now that the pattern imports React Flow', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const canvas: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/flow-canvas.json'), 'utf8'),
  )
  expect(canvas.dependencies).toContain('@xyflow/react@12.12.0')
})

test('resolves the core entry of a pattern from a block import', () => {
  const root = resolve(import.meta.dir, '../../..')
  const configuration = ts.readConfigFile(
    join(root, 'tsconfig.json'),
    ts.sys.readFile,
  )
  const parsed = ts.parseJsonConfigFileContent(
    configuration.config,
    ts.sys,
    root,
  )
  const resolved = ts.resolveModuleName(
    '@tc96/patterns/flow/canvas/core',
    join(root, 'packages/blocks/src/application/flow/shared/types.ts'),
    parsed.options,
    ts.sys,
  ).resolvedModule
  expect(resolved?.resolvedFileName).toBe(
    join(root, 'packages/patterns/src/flow/canvas/core.ts'),
  )
})

test('builds the app-shell-collapsible-sidebar item with the shell shared files and the sidebar from COSS', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(
      join(root, 'dist/registry/app-shell-collapsible-sidebar.json'),
      'utf8',
    ),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('app-shell-collapsible-sidebar')
  expect(item.registryDependencies).toContain('@ui/sidebar')
  expect(item.registryDependencies).toContain('@ui/breadcrumb')
  expect(paths).toContain(
    'blocks/application/shell/app-shell-collapsible-sidebar/index.ts',
  )
  expect(paths).toContain('blocks/application/shell/shared/shell-nav.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/shell/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the tasks item with its contract at the group path', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/tasks.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)
  expect(paths).toContain('blocks/data/tasks/index.ts')
  expect(paths).toContain('blocks/data/tasks/tasks-definition.ts')
  expect(paths).toContain('blocks/data/tasks/types.ts')
})

test('builds the login-1 item with the auth shared files and the form parts from COSS', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/login-1.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('login-1')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/checkbox',
      '@ui/field',
      '@ui/form',
      '@ui/input',
      '@ui/input-group',
      '@ui/render-anchor',
      '@ui/separator',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/login-1/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/shell/')),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the login-2 item with the auth shared files and only the form parts it renders', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/login-2.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('login-2')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input',
      '@ui/input-group',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/login-2/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/auth/login-1/')),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the otp-1 item with the auth shared files and the otp field from COSS', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/otp-1.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('otp-1')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/otp-field',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/otp-1/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/shell/')),
  ).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/auth/login-1/')),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the signup-1 item with the auth shared files and the form parts from COSS', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/signup-1.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('signup-1')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input',
      '@ui/input-group',
      '@ui/render-anchor',
      '@ui/separator',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/signup-1/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(paths).toContain(
    'blocks/application/auth/shared/auth-password-feedback.tsx',
  )
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/shell/')),
  ).toBe(false)
  expect(
    paths.some(
      (path) =>
        path.startsWith('blocks/application/auth/login-1/') ||
        path.startsWith('blocks/application/auth/otp-1/'),
    ),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the reset-password-1 item with the auth shared files and the form parts from COSS', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/reset-password-1.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('reset-password-1')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input-group',
      '@ui/render-anchor',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/reset-password-1/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(paths).toContain(
    'blocks/application/auth/shared/auth-password-field.tsx',
  )
  expect(paths).toContain(
    'blocks/application/auth/shared/auth-password-feedback.tsx',
  )
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/shell/')),
  ).toBe(false)
  expect(
    paths.some(
      (path) =>
        path.startsWith('blocks/application/auth/login-1/') ||
        path.startsWith('blocks/application/auth/otp-1/') ||
        path.startsWith('blocks/application/auth/signup-1/'),
    ),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the reset-password-2 item with the auth shared files and its own countdown formatter', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/reset-password-2.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('reset-password-2')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input-group',
      '@ui/render-anchor',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/reset-password-2/index.ts')
  expect(paths).toContain(
    'blocks/application/auth/reset-password-2/format-countdown.ts',
  )
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(paths).toContain(
    'blocks/application/auth/shared/auth-password-field.tsx',
  )
  expect(paths).toContain(
    'blocks/application/auth/shared/auth-password-feedback.tsx',
  )
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/shell/')),
  ).toBe(false)
  expect(
    paths.some(
      (path) =>
        path.startsWith('blocks/application/auth/login-1/') ||
        path.startsWith('blocks/application/auth/otp-1/') ||
        path.startsWith('blocks/application/auth/signup-1/') ||
        path.startsWith('blocks/application/auth/reset-password-1/'),
    ),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the forgot-password-1 item with the auth shared files and the form parts from COSS', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/forgot-password-1.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('forgot-password-1')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input',
      '@ui/render-anchor',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/forgot-password-1/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/shell/')),
  ).toBe(false)
  expect(
    paths.some(
      (path) =>
        path.startsWith('blocks/application/auth/login-1/') ||
        path.startsWith('blocks/application/auth/otp-1/') ||
        path.startsWith('blocks/application/auth/signup-1/') ||
        path.startsWith('blocks/application/auth/reset-password-1/') ||
        path.startsWith('blocks/application/auth/reset-password-2/'),
    ),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the signup-2 item with the auth shared files and only the form parts it renders', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/signup-2.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('signup-2')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input',
      '@ui/input-group',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/signup-2/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) => path.startsWith('blocks/application/auth/signup-1/')),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the forgot-password-2 item with the auth shared files and only the form parts it renders', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/forgot-password-2.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)

  expect(item.name).toBe('forgot-password-2')
  expect(item.registryDependencies).toEqual(
    expect.arrayContaining([
      '@ui/alert',
      '@ui/button',
      '@ui/card',
      '@ui/field',
      '@ui/form',
      '@ui/input',
    ]),
  )
  expect(paths).toContain('blocks/application/auth/forgot-password-2/index.ts')
  expect(paths).toContain('blocks/application/auth/shared/auth-card.tsx')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/application/auth/') ||
        path.startsWith('helpers/'),
    ),
  ).toBe(true)
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
  expect(
    paths.some((path) =>
      path.startsWith('blocks/application/auth/forgot-password-1/'),
    ),
  ).toBe(false)
  expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
})

test('builds the flow blocks from application/flow, the flow patterns, the assistant and helpers only', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  for (const name of ['flow-1', 'flow-2']) {
    const item: RegistryItem = JSON.parse(
      readFileSync(join(root, `dist/registry/${name}.json`), 'utf8'),
    )
    const paths = item.files.map((file) => file.path)

    expect(item.name).toBe(name)
    expect(item.dependencies).toContain('@xyflow/react@12.12.0')
    expect(item.dependencies).toContain('d3-hierarchy@3.1.2')
    expect(paths).toContain(`blocks/application/flow/${name}/index.ts`)
    expect(
      paths.every(
        (path) =>
          path.startsWith('blocks/application/flow/') ||
          path.startsWith('patterns/flow/') ||
          path.startsWith('patterns/chat/assistant/') ||
          path.startsWith('patterns/chat/conversation/') ||
          path.startsWith('patterns/composer/') ||
          path.startsWith('helpers/') ||
          path.startsWith('core/'),
      ),
    ).toBe(true)
    expect(paths.some((path) => /\.test\.(ts|tsx)$/.test(path))).toBe(false)
    expect(paths.some((path) => path.includes('application/shell'))).toBe(false)
  }
})

test('builds flow-3 with the flow canvas and flow-4 with the flow core only', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const read = (name: string): RegistryItem =>
    JSON.parse(readFileSync(join(root, `dist/registry/${name}.json`), 'utf8'))
  const allowed = (path: string) =>
    path.startsWith('blocks/application/flow/') ||
    path.startsWith('patterns/flow/canvas/') ||
    path.startsWith('patterns/surfaces/state/') ||
    path.startsWith('helpers/') ||
    path.startsWith('core/')

  const monitor = read('flow-3')
  const monitorPaths = monitor.files.map((file) => file.path)
  expect(monitor.dependencies).toContain('@xyflow/react@12.12.0')
  expect(monitor.dependencies).toContain('d3-hierarchy@3.1.2')
  expect(monitorPaths).toContain('blocks/application/flow/flow-3/index.ts')
  expect(monitorPaths.every(allowed)).toBe(true)

  const map = read('flow-4')
  const mapPaths = map.files.map((file) => file.path)
  expect(map.dependencies).toContain('d3-hierarchy@3.1.2')
  expect(map.dependencies).not.toContain('@xyflow/react@12.12.0')
  expect(mapPaths).toContain('blocks/application/flow/flow-4/index.ts')
  expect(mapPaths.every(allowed)).toBe(true)
  expect(
    mapPaths.some((path) => path.startsWith('blocks/application/flow/shared/')),
  ).toBe(false)
  expect(
    mapPaths.some((path) =>
      path.startsWith('patterns/flow/canvas/composition/'),
    ),
  ).toBe(false)
  for (const path of [...monitorPaths, ...mapPaths])
    expect(/\.test\.(ts|tsx)$/.test(path)).toBe(false)
})

test('builds ai-chat-1 on the chat conversation and composer with the state surface only', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const item: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/ai-chat-1.json'), 'utf8'),
  )
  const paths = item.files.map((file) => file.path)
  expect(paths).toContain('blocks/ai-agents/ai-chat/ai-chat-1/index.ts')
  expect(paths).toContain('patterns/composer/index.ts')
  expect(
    paths.every(
      (path) =>
        path.startsWith('blocks/ai-agents/ai-chat/ai-chat-1/') ||
        path.startsWith('patterns/chat/conversation/') ||
        path.startsWith('patterns/composer/') ||
        path.startsWith('patterns/surfaces/state/'),
    ),
  ).toBe(true)
  expect(paths).toContain('patterns/chat/conversation/chat-conversation.tsx')
  expect(item.registryDependencies).toContain('@ui/composer-editor')
  expect(item.registryDependencies).not.toContain('@ui/chat')
})

const assemblyItem = (code: string): RegistryItem => ({
  ...item('patterns/record-dialog/index.ts', ''),
  assemblies: [
    {
      item: 'record-dialog',
      graphs: [
        {
          pattern: 'record-dialog',
          nodes: [
            { id: 'RecordDialog', from: '@tc96/ui/patterns' },
            { id: 'Button', from: '@tc96/ui/button' },
          ],
          edges: [
            {
              parent: 'RecordDialog',
              child: 'Button',
              slot: 'actions',
              cardinality: 'many',
            },
          ],
          reference: 'patterns-recorddialog--default',
        },
      ],
      reference: { story: 'patterns-recorddialog--default', code },
    },
  ],
})

test('rewrites the assembly reference and graph imports to the consumer aliases', () => {
  const code =
    "import { RecordDialog } from '@tc96/ui/patterns'\nimport { Button } from '@tc96/ui/button'\nimport { useState } from 'react'\n"
  const built = prepareItem(assemblyItem(code), defaultConfig)
  const [assembly] = prepareItem(built, config).assemblies ?? []

  expect(assembly?.reference.code).toBe(
    "import { RecordDialog } from '@consumer/patterns'\nimport { Button } from '@consumer/visual/button'\nimport { useState } from 'react'\n",
  )
  expect(assembly?.graphs[0]?.nodes.map((node) => node.from)).toEqual([
    '@consumer/patterns',
    '@consumer/visual/button',
  ])
  expect(assembly?.reference.story).toBe('patterns-recorddialog--default')
})

test('keeps one assembly per item when items are combined', () => {
  const first = assemblyItem('')
  const combined = combineItems([
    first,
    first,
    item('patterns/list/index.ts', ''),
  ])

  expect(combined.assemblies?.map((assembly) => assembly.item)).toEqual([
    'record-dialog',
  ])
  expect(
    combineItems([item('patterns/list/index.ts', '')]).assemblies,
  ).toBeUndefined()
})

test('builds every pattern item with its graph and a self-contained reference', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  for (const name of patternNames) {
    const built: RegistryItem = JSON.parse(
      readFileSync(join(root, `dist/registry/${name}.json`), 'utf8'),
    )
    const [assembly] = built.assemblies ?? []
    expect(assembly?.item).toBe(name)
    expect(assembly?.graphs[0]?.reference).toBe(assembly?.reference.story)
    expect(assembly?.reference.code).not.toMatch(/from\s+['"]\.{1,2}\//)
  }
})

test('ships the graphs of the patterns an item carries along', () => {
  const root = resolve(import.meta.dir, '../../..')
  expect(build.status).toBe(0)
  const preview: RegistryItem = JSON.parse(
    readFileSync(join(root, 'dist/registry/record-preview.json'), 'utf8'),
  )
  const patterns = preview.assemblies?.[0]?.graphs.map((graph) => graph.pattern)

  expect(patterns?.[0]).toBe('record-preview')
  expect(patterns).toContain('record-group')
})
