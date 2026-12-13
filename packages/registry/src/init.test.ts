import { afterEach, expect, test } from 'bun:test'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { readInstallConfig } from './config'
import { init, packageLayouts } from './init'
import { addFolderExports, importedFolders } from './workspace'

const roots: string[] = []
afterEach(async () => {
  for (const root of roots.splice(0))
    await rm(root, { recursive: true, force: true })
})

async function monorepo() {
  const root = await mkdtemp(join(tmpdir(), 'tc96-init-'))
  roots.push(root)
  const json = (path: string, value: unknown) =>
    writeFile(join(root, path), `${JSON.stringify(value, null, 2)}\n`)
  await json('package.json', {
    workspaces: ['packages/*'],
  })
  await json('tsconfig.json', { compilerOptions: {} })
  await mkdir(join(root, 'packages/utils'), { recursive: true })
  await json('packages/utils/package.json', { name: '@tc96/utils' })
  await mkdir(join(root, 'packages/primitives/src/styles'), { recursive: true })
  await writeFile(join(root, 'packages/primitives/src/styles/globals.css'), '')
  return root
}

const readJson = async (root: string, path: string) =>
  JSON.parse(await readFile(join(root, path), 'utf8'))

test('writes components.json and the exports of the four packages', async () => {
  const root = await monorepo()
  const added = Object.values(packageLayouts).flatMap((layout) =>
    Object.keys(layout.exports),
  )
  expect(await init(root)).toEqual({
    components: 'created',
    exportsAdded: added,
    warnings: [],
  })
  const components = await readJson(root, 'components.json')
  expect(components.tailwind.css).toBe(
    'packages/primitives/src/styles/globals.css',
  )
  expect(components.aliases).toMatchObject({
    ui: '@tc96/primitives',
    utils: '@tc96/utils',
    hooks: '@tc96/primitives/hooks',
    lib: '@tc96/primitives/lib',
    helpers: '@tc96/core/helpers',
    patterns: '@tc96/patterns',
    blocks: '@tc96/blocks',
  })
  expect(
    (await readJson(root, 'packages/primitives/package.json')).exports['./*'],
  ).toBe('./src/components/*.tsx')
  expect(
    (await readJson(root, 'packages/patterns/package.json')).exports['.'],
  ).toBe('./src/index.ts')
  expect((await readInstallConfig(root, { blocks: true })).paths).toEqual({
    ui: 'packages/primitives/src/components',
    hooks: 'packages/primitives/src/hooks',
    lib: 'packages/primitives/src/lib',
    helpers: 'packages/core/src/helpers',
    patterns: 'packages/patterns/src',
    blocks: 'packages/blocks/src',
  })
})

test('keeps an edited components.json and runs again without changes', async () => {
  const root = await monorepo()
  await init(root)
  const custom = {
    aliases: {
      ui: '@tc96/primitives',
      utils: '@tc96/utils',
      patterns: '@tc96/patterns',
    },
  }
  await writeFile(join(root, 'components.json'), JSON.stringify(custom))
  expect(await init(root)).toEqual({
    components: 'kept',
    exportsAdded: [],
    warnings: [],
  })
  expect(await readJson(root, 'components.json')).toEqual(custom)
})

test('moves a single-package consumer off @tc96/ui onto the four packages', async () => {
  const root = await monorepo()
  await writeFile(
    join(root, 'components.json'),
    JSON.stringify({
      aliases: {
        ui: '@tc96/ui',
        utils: '@acme/utils',
        patterns: '@tc96/ui/patterns',
        blocks: '@tc96/ui/blocks',
      },
    }),
  )
  const result = await init(root)
  expect(result.components).toBe('kept')
  expect(result.exportsAdded).toContain('./collection/types/*')
  expect(result.exportsAdded).toContain('./*/parts')
  expect(result.warnings[0]).toContain('pointed ui at @tc96/ui')
  const components = await readJson(root, 'components.json')
  expect(components.aliases).toMatchObject({
    ui: '@tc96/primitives',
    utils: '@acme/utils',
    helpers: '@tc96/core/helpers',
    patterns: '@tc96/patterns',
    blocks: '@tc96/blocks',
  })
  const patterns = await readJson(root, 'packages/patterns/package.json')
  expect(patterns.exports['./*/parts']).toBe('./src/*/parts.ts')
  expect(patterns.exports['./collection/types/*']).toBe(
    './src/collection/types/*.ts',
  )
})

test('leaves the packages alone when components.json points elsewhere', async () => {
  const root = await monorepo()
  await writeFile(
    join(root, 'components.json'),
    JSON.stringify({ aliases: { ui: '@acme/ui', utils: '@acme/utils' } }),
  )
  const result = await init(root)
  expect(result.exportsAdded).toEqual([])
  expect(result.warnings[0]).toContain('points ui to @acme/ui')
  expect(
    await readJson(root, 'packages/core/package.json').catch(() => undefined),
  ).toBeUndefined()
})

test('requires the utils package of the tc96-mono layout', async () => {
  const root = await mkdtemp(join(tmpdir(), 'tc96-init-'))
  roots.push(root)
  await expect(init(root)).rejects.toThrow(
    'cannot find packages/utils/package.json',
  )
})

test('exports the folder components the CLI installs into the primitives package', async () => {
  const root = await monorepo()
  await init(root)
  await mkdir(join(root, 'packages/primitives/src/components/text'), {
    recursive: true,
  })
  await writeFile(
    join(root, 'packages/primitives/src/components/text/index.ts'),
    '',
  )
  expect(
    addFolderExports(root, '@tc96/primitives', ['text', 'button']),
  ).toEqual(['./text'])
  expect(
    (await readJson(root, 'packages/primitives/package.json')).exports[
      './text'
    ],
  ).toBe('./src/components/text/index.ts')
  expect(addFolderExports(root, '@tc96/primitives', ['text'])).toEqual([])
})

test('lists the pattern folders installed files import by folder', async () => {
  const root = await monorepo()
  await init(root)
  const patterns = join(root, 'packages/patterns/src')
  await mkdir(join(patterns, 'view-settings/components'), { recursive: true })
  await writeFile(join(patterns, 'view-settings/components/index.ts'), '')
  await mkdir(join(patterns, 'toolbar'), { recursive: true })
  await writeFile(join(patterns, 'toolbar/toolbar.tsx'), '')
  expect(
    importedFolders(root, '@tc96/patterns', [
      "import { ViewSettings } from '@tc96/patterns/view-settings/components'",
      "import { Toolbar } from '@tc96/patterns/toolbar/toolbar'",
      "import { cn } from '@tc96/utils'",
    ]),
  ).toEqual(['view-settings/components'])
  expect(
    addFolderExports(root, '@tc96/patterns', ['view-settings/components']),
  ).toEqual(['./view-settings/components'])
})
