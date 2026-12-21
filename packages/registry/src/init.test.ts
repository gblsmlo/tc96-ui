import { afterEach, expect, test } from 'bun:test'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { readInstallConfig } from './config'
import { init, packageLayouts } from './init'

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

test('writes components.json with ui and patterns from @tc96/ui and the core and blocks exports', async () => {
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
  expect(components.aliases).toEqual({
    components: '@tc96/ui/web',
    ui: '@tc96/ui/web',
    utils: '@tc96/utils',
    helpers: '@tc96/core/helpers',
    patterns: '@tc96/ui/web',
    blocks: '@tc96/blocks',
  })
  expect(Object.keys(packageLayouts)).toEqual(['core', 'blocks'])
  expect(
    await readJson(root, 'packages/patterns/package.json').catch(
      () => undefined,
    ),
  ).toBeUndefined()
  expect((await readInstallConfig(root, { blocks: true })).paths).toEqual({
    helpers: 'packages/core/src/helpers',
    blocks: 'packages/blocks/src',
  })
})

test('keeps an edited components.json and runs again without changes', async () => {
  const root = await monorepo()
  await init(root)
  const custom = {
    aliases: {
      ui: '@tc96/ui/web',
      utils: '@tc96/utils',
      helpers: '@tc96/core/helpers',
      patterns: '@tc96/ui/web',
      blocks: '@tc96/blocks',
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

test('points a consumer with copied ui and patterns at @tc96/ui and keeps its file', async () => {
  const root = await monorepo()
  const copied = {
    aliases: {
      ui: '@tc96/primitives',
      utils: '@tc96/utils',
      helpers: '@tc96/core/helpers',
      patterns: '@tc96/patterns',
      blocks: '@tc96/blocks',
    },
  }
  await writeFile(join(root, 'components.json'), JSON.stringify(copied))
  const result = await init(root)
  expect(result.components).toBe('kept')
  expect(result.exportsAdded).toContain('./helpers/*')
  expect(result.warnings[0]).toContain(
    'components.json points ui to @tc96/primitives and patterns to @tc96/patterns.',
  )
  expect(result.warnings[0]).toContain('@tc96/ui/web')
  expect(await readJson(root, 'components.json')).toEqual(copied)
})

test('leaves the packages alone when components.json points elsewhere', async () => {
  const root = await monorepo()
  await writeFile(
    join(root, 'components.json'),
    JSON.stringify({ aliases: { ui: '@acme/ui', utils: '@acme/utils' } }),
  )
  const result = await init(root)
  expect(result.exportsAdded).toEqual([])
  expect(result.warnings[1]).toContain('points helpers to @acme/helpers')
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
