import { beforeAll, expect, test } from 'bun:test'
import { type SpawnSyncReturns, spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { blockEntry } from './catalog'
import { blockIndexes } from './block-index'
import {
  assertDistributable,
  blockNames,
  blockSources,
  combineItems,
  type InstallConfig,
  isBlock,
  itemCompanions,
  type PublishedItem,
  patternNames,
  prepareItem,
  publishedMessage,
  type RegistryItem,
  rewriteRepoSpecifier,
  selectItems,
  validateConfig,
  replacedItems,
} from './manifest'

const config: InstallConfig = {
  aliases: {
    ui: '@tc96/ui/web',
    utils: '@consumer/helpers/cn',
    hooks: '@tc96/ui/web/hooks',
    lib: '@tc96/ui/web/lib',
    helpers: '@consumer/toolkit',
    patterns: '@tc96/ui/web',
    blocks: '@consumer/blocks',
  },
  paths: {
    helpers: 'packages/toolkit/src',
    blocks: 'apps/web/src/blocks',
  },
}

const root = resolve(import.meta.dir, '../../..')
const { version: uiVersion } = JSON.parse(
  readFileSync(join(root, 'packages/ui/package.json'), 'utf8'),
)
let build: SpawnSyncReturns<Buffer>

beforeAll(() => {
  build = spawnSync(
    process.execPath,
    ['packages/registry/src/build-registry.ts'],
    { cwd: root },
  )
}, 120_000)

function item(path: string, content: string): RegistryItem {
  return {
    name: 'proof',
    type: 'registry:block',
    files: [{ path, type: 'registry:file', content }],
    dependencies: [],
  }
}

const built = (name: string): RegistryItem =>
  JSON.parse(readFileSync(join(root, `dist/registry/${name}.json`), 'utf8'))

test('selects blocks once, each with its companions', () => {
  expect(
    selectItems(['content-editor-3', 'login-1', 'content-editor-3']),
  ).toEqual(['content-editor-3', 'login-1'])
  expect(selectItems(['legal-1'])).toEqual([
    'legal-1',
    'record-dialog-legal-1',
    'record-single-legal-1',
  ])
  expect(selectItems(['tasks-1', 'tasks-2'])).toEqual([
    'tasks-1',
    'record-dialog-tasks-1',
    'tasks-2',
  ])
  expect(selectItems(['record-dialog-legal-1', 'legal-1'])).toEqual([
    'record-dialog-legal-1',
    'legal-1',
    'record-single-legal-1',
  ])
})
test('installs each finance block with the record dialogs and the page of its records', () => {
  expect(selectItems(['finance-3'])).toEqual([
    'finance-3',
    'record-dialog-finance-6',
    'record-single-finance-1',
  ])
  const finance = ['1', '2', '3', '4', '5'].map((n) => `finance-${n}`)
  expect(
    selectItems(finance).filter((name) => name.startsWith('record-dialog-')),
  ).toHaveLength(7)
  expect(
    selectItems(finance).filter((name) => name.startsWith('record-single-')),
  ).toEqual([
    'record-single-finance-1',
    'record-single-finance-2',
    'record-single-finance-3',
  ])
})
test('names only blocks as companions', () => {
  for (const [item, companions] of Object.entries(itemCompanions)) {
    expect(isBlock(item)).toBe(true)
    for (const companion of companions ?? [])
      expect(isBlock(companion)).toBe(true)
  }
})
test('answers a replaced name with the blocks that took its place', () => {
  expect(() => selectItems(['crm'])).toThrow(
    'crm was replaced by crm-1, crm-2, crm-4. Install with: tc96 add <name>',
  )
  expect(() => selectItems(['crm-3'])).toThrow(
    'crm-3 was replaced by crm-2. Install with: tc96 add crm-2',
  )
  for (const [name, blocks] of Object.entries(replacedItems)) {
    expect(isBlock(name)).toBe(false)
    expect(blocks.length).toBeGreaterThan(0)
    for (const block of blocks) expect(isBlock(block)).toBe(true)
  }
})
test('lists every replaced name in the migration guide', () => {
  const guide = readFileSync(
    resolve(import.meta.dir, '../../../docs/migrate-to-package.md'),
    'utf8',
  )
  const section =
    guide.split('## 10. Block names that changed')[1]?.split('\n## ')[0] ?? ''
  const rows = [...section.matchAll(/^\| `([^`]+)` \| (.+) \|$/gm)].map(
    ([, name = '', blocks = '']) => [
      name,
      [...blocks.matchAll(/`([^`]+)`/g)].map(([, block]) => block),
    ],
  )
  expect(Object.fromEntries(rows)).toEqual(replacedItems)
})
test('selects no pattern and no unknown item', () => {
  expect(() => selectItems(['collection'])).toThrow('Unknown block: collection')
  expect(() => selectItems(['filter-builder'])).toThrow('Unknown block')
  expect(() => selectItems([])).toThrow('Choose at least one block.')
})
test('rewrites ui, hooks, lib and patterns imports to @tc96/ui/web', () => {
  for (const specifier of [
    '@tc96/primitives/button',
    '@tc96/primitives/hooks/use-media-query',
    '@tc96/primitives/lib/vocabulary',
    '@tc96/patterns',
    '@tc96/patterns/flow/canvas/composition/flow-canvas/flow-canvas',
  ])
    expect(rewriteRepoSpecifier(specifier, config)).toBe('@tc96/ui/web')
  for (const specifier of [
    '@tc96/ui/web',
    '@tc96/ui/web/patterns/calendar-view',
    '@tc96/ui/core',
    '@tc96/ui/tokens',
    '@tc96/ui/web/theme.css',
  ])
    expect(rewriteRepoSpecifier(specifier, config)).toBe(specifier)
})
test('maps block files and imports to the blocks destination', () => {
  const result = prepareItem(
    item(
      'blocks/application/content-editor/content-editor-3/content-editor-3.tsx',
      'import { Sidebar } from "@tc96/primitives/sidebar"\nimport { ProgressRing } from "@tc96/patterns/widgets/shared/progress-ring"\nimport { NavMain } from "@tc96/blocks/application/content-editor/shared/nav-main"\nimport { initials } from "@tc96/core/helpers/initials"\nimport { cn } from "@tc96/utils"\nconst text = "@tc96/primitives/button"\n',
    ),
    config,
  )
  expect(result.files[0]).toMatchObject({
    target:
      '~/apps/web/src/blocks/application/content-editor/content-editor-3/content-editor-3.tsx',
    content:
      'import { Sidebar } from "@tc96/ui/web"\nimport { ProgressRing } from "@tc96/ui/web"\nimport { NavMain } from "@consumer/blocks/application/content-editor/shared/nav-main"\nimport { initials } from "@consumer/toolkit/initials"\nimport { cn } from "@consumer/helpers/cn"\nconst text = "@tc96/primitives/button"\n',
  })
  expect(() =>
    prepareItem(
      item('blocks/application/content-editor/content-editor-3/index.ts', ''),
      {
        ...config,
        paths: { ...config.paths, blocks: undefined },
      },
    ),
  ).toThrow('Invalid registry path')
})
test('maps helpers and core modules to the helpers destination', () => {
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
          path: 'core/vocabulary.ts',
          type: 'registry:file',
          content: 'export const vocabulary = 1\n',
        },
      ],
      dependencies: [],
    },
    config,
  )
  expect(result.files[0]?.target).toBe('~/packages/toolkit/src/format.ts')
  expect(result.files[1]?.target).toBe('~/packages/toolkit/src/vocabulary.ts')
})
test('refuses to distribute ui, patterns or utils files', () => {
  for (const path of [
    'components/button.tsx',
    'patterns/collection/index.ts',
    'hooks/use-x.ts',
    'utils/src/index.ts',
    'elements/src/text.tsx',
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
      assertDistributable(item('blocks/views/global.css', token)),
    ).toThrow('redefines the theme')
  expect(() =>
    assertDistributable(
      item('blocks/views/list.tsx', 'const c = "dark:bg-muted"\n'),
    ),
  ).not.toThrow()
})
test('requires every alias and the helpers path', () => {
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
  expect(() =>
    validateConfig({
      aliases: { ...config.aliases, elements: '@consumer/atoms' },
      paths: { ...config.paths, elements: 'packages/atoms/src' },
    } as unknown as InstallConfig),
  ).not.toThrow()
})
test('combines the files and npm dependencies of several blocks', () => {
  const combined = combineItems([
    { ...item('blocks/a/a.ts', ''), dependencies: ['@tc96/ui', 'motion@1'] },
    { ...item('blocks/b/b.ts', ''), dependencies: ['@tc96/ui'] },
  ])
  expect(combined.files.map(({ path }) => path)).toEqual([
    'blocks/a/a.ts',
    'blocks/b/b.ts',
  ])
  expect(combined.dependencies).toEqual(['@tc96/ui', 'motion@1'])
})
test('names the import that replaces a published item', () => {
  expect(
    publishedMessage({
      name: 'checklist',
      layer: 'patterns',
      subpath: '@tc96/ui/web/patterns/checklist',
      example: 'Checklist',
    }),
  ).toBe(
    "checklist is a pattern published in @tc96/ui; tc96 add installs only blocks and themes.\nAdd the package: bun add @tc96/ui\nThen import it: import { Checklist } from '@tc96/ui/web' (or from '@tc96/ui/web/patterns/checklist').",
  )
  expect(
    publishedMessage({
      name: 'button',
      layer: 'ui',
      subpath: '@tc96/ui/web/primitives/button',
      example: 'Button',
    }),
  ).toStartWith('button is a ui component published in @tc96/ui;')
})

test('lists every block folder in blockSources', () => {
  const indexes: ReadonlySet<string> = new Set(blockIndexes)
  const folders = ['*/*/*/index.ts', '*/*/index.ts']
    .flatMap((pattern) => [
      ...new Bun.Glob(pattern).scanSync(join(root, 'packages/blocks/src')),
    ])
    .map((path) => path.replace(/\/index\.ts$/, ''))
    .filter((path) => !path.endsWith('/shared') && !indexes.has(path))
    .sort()
  expect(folders).toEqual(Object.values(blockSources).sort())
  expect(Object.keys(blockSources).sort()).toEqual([...blockNames].sort())
})

test('builds every block importing ui and patterns from @tc96/ui/web, with the package as a dependency', () => {
  expect(build.stderr.toString()).toBe('')
  expect(build.status).toBe(0)
  for (const name of blockNames) {
    const block = built(name)
    expect(block.files.length).toBeGreaterThan(0)
    for (const file of block.files) {
      expect(file.path).toMatch(/^(blocks|helpers|core)\//)
      expect(file.path).not.toMatch(/\.test\.tsx?$/)
      expect(file.content).not.toMatch(/['"]@tc96\/(primitives|patterns)/)
    }
    const usesPackage = block.files.some((file) =>
      file.content.includes("from '@tc96/ui/web'"),
    )
    expect(
      block.dependencies.filter((name) => name.startsWith('@tc96/ui')),
    ).toEqual(usesPackage ? [`@tc96/ui@${uiVersion}`] : [])
    expect(block).not.toHaveProperty('registryDependencies')
    const { category, description, domain, title } = blockEntry(name)
    expect(block).toMatchObject({ title, description })
    expect(block.categories).toEqual(domain ? [category, domain] : [category])
  }
})

test('builds the CLI with the version of @tc96/ui', () => {
  const cli = JSON.parse(
    readFileSync(join(root, 'dist/cli/package.json'), 'utf8'),
  )
  expect(cli.version).toBe(uiVersion)
})

test('builds login-1 with its auth shared files and the form parts from @tc96/ui/web', () => {
  const block = built('login-1')
  const paths = block.files.map((file) => file.path)
  expect(paths).toContain('blocks/auth/login/login-1/index.ts')
  expect(paths.some((path) => path.startsWith('blocks/auth/shared/'))).toBe(
    true,
  )
  expect(block.files.map((file) => file.content).join('\n')).toContain(
    "from '@tc96/ui/web'",
  )
  expect(block.prompt?.kind).toBe('block')
})

test('builds tasks-2 with its own folder, the shared one and no pattern file', () => {
  const paths = built('tasks-2').files.map((file) => file.path)
  expect(paths).toContain('blocks/data/tasks/tasks-2/index.ts')
  expect(paths).toContain('blocks/data/tasks/tasks-2/tasks-2-definition.ts')
  expect(paths).toContain('blocks/data/tasks/shared/types.ts')
  expect(paths.some((path) => path.startsWith('patterns/'))).toBe(false)
})

test('lists every pattern and ui item as published, and emits no installable item for them', () => {
  const published = JSON.parse(
    readFileSync(join(root, 'dist/registry/published.json'), 'utf8'),
  ) as { package: string; entry: string; items: PublishedItem[] }
  expect(published.package).toBe('@tc96/ui')
  expect(published.entry).toBe('@tc96/ui/web')
  const byName = new Map(published.items.map((item) => [item.name, item]))
  for (const name of [...patternNames, 'view']) {
    expect(byName.get(name)?.layer).toBe('patterns')
    expect(existsSync(join(root, `dist/cli/registry/${name}.json`))).toBe(false)
  }
  expect(byName.get('button')).toEqual({
    name: 'button',
    layer: 'ui',
    subpath: '@tc96/ui/web/primitives/button',
    example: 'Button',
  })
  expect(byName.get('chat-conversation')?.subpath).toBe(
    '@tc96/ui/web/patterns/chat/conversation',
  )
  expect(byName.get('view')?.subpath).toBe('@tc96/ui/web/patterns/collection')
  for (const leftover of ['ui', 'aggregate.json', 'view.json'])
    expect(existsSync(join(root, 'dist/cli/registry', leftover))).toBe(false)
  expect(existsSync(join(root, 'dist/cli/registry/published.json'))).toBe(true)
})

test('installs every block in a folder of its own', () => {
  const folders = Object.values(blockSources)
  expect(new Set(folders).size).toBe(folders.length)
  expect(
    folders.filter((a) => folders.some((b) => b.startsWith(`${a}/`))),
  ).toEqual([])
})
