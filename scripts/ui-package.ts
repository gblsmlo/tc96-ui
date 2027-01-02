import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import ts from 'typescript'
import type { blockIndexes } from '../packages/registry/src/block-index'
import { manifestPath, type UiManifest, uiSourcePath } from './coss'

export const uiPackageRoot = 'packages/ui'
export const uiDist = 'dist/ui'
export const exportsSnapshotPath = 'docs/architecture/ui-package-exports.json'

/** The workspace packages @tc96/ui bundles; the published tarball never names them. */
export const bundledPackages = [
  'core',
  'utils',
  'primitives',
  'patterns',
  'blocks',
  'locales',
  'native',
  'themes',
  'tokens',
] as const

export const cssEntries = {
  './tokens.css': './tokens.css',
  './web/styles.css': './web/styles.css',
  './web/theme.css': './web/theme.css',
  './native/theme.css': './native/theme.css',
} as const

/**
 * One web primitive per ui manifest item, named after it. An item made of
 * several modules without an index ships one entry per module.
 */
export function primitiveEntries(): Record<string, string> {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as UiManifest
  const entries: Record<string, string> = {}
  for (const [name, item] of Object.entries(manifest.items)) {
    const modules = (item.paths ?? [`${name}.tsx`]).filter((path) =>
      /\.tsx?$/.test(path),
    )
    const index = modules.find((path) => path.endsWith('/index.ts'))
    if (index || modules.length === 1)
      entries[`web/primitives/${name}`] = uiSourcePath(
        index ?? modules[0] ?? '',
      )
    else
      for (const path of modules)
        entries[`web/primitives/${path.replace(/\.tsx?$/, '')}`] =
          uiSourcePath(path)
  }
  return entries
}

// The record patterns were published before the `records` folder, so their public path leaves it out.
export const patternEntry = (folder: string) =>
  `web/patterns/${folder.replace(/^records\//, '')}`

/** The patterns aggregate and every barrel it re-exports. */
export function patternEntries(): Record<string, string> {
  const aggregate = 'packages/patterns/src/index.ts'
  const entries: Record<string, string> = { 'web/patterns/index': aggregate }
  for (const { fileName } of ts.preProcessFile(readFileSync(aggregate, 'utf8'))
    .importedFiles) {
    const folder = fileName.match(/^\.\/(.+)\/index$/)?.[1]
    if (folder)
      entries[patternEntry(folder)] = `packages/patterns/src/${folder}/index.ts`
  }
  return entries
}

/** The block indexes the package publishes, by category or by kind (ADR 0044). */
export const publishedBlocks = [
  'ai-agents/chat-init',
  'application/flow',
  'auth',
  'dashboards',
  'data',
  'records/record-dialog',
  'records/record-group',
  'records/record-preview',
  'records/record-properties',
  'records/record-single',
  'widgets',
] as const satisfies readonly (typeof blockIndexes)[number][]

export function blockEntries(): Record<string, string> {
  return Object.fromEntries(
    publishedBlocks.map((index) => [
      `web/blocks/${index}`,
      `packages/blocks/src/${index}/index.ts`,
    ]),
  )
}

/** Every published block as a file of its own that no subpath exports: Bun keeps unused definitions of a file that holds several blocks. */
export function blockChunks(): Record<string, string> {
  return Object.fromEntries(
    Object.values(blockEntries()).flatMap((index) =>
      ts
        .preProcessFile(readFileSync(index, 'utf8'))
        .importedFiles.map(({ fileName }) => {
          const block = join(dirname(index), fileName)
          return [
            `chunks/${block.replace('packages/blocks/src/', 'blocks/')}`,
            `${block}/index.ts`,
          ]
        }),
    ),
  )
}

/** The languages the package publishes, one entry each. */
export const publishedLocales = ['en', 'pt-BR'] as const

/** The entries with the texts of the blocks: one per entry of `publishedBlocks`, then the blocks that only the CLI installs. */
const blockLocales = [
  ...publishedBlocks,
  'ai-agents/agent-teams',
  'ai-agents/chat-conversation',
  'application',
  'marketing',
  'settings',
  'summary',
]

export function localeEntries(): Record<string, string> {
  return Object.fromEntries(
    publishedLocales.flatMap((locale) => {
      const root = `packages/locales/src/${locale}`
      const blocks =
        locale === 'en'
          ? []
          : blockLocales.map((entry) => {
              const file = `${root}/blocks/${entry}`
              return [
                `locales/${locale}/blocks/${entry}`,
                existsSync(`${file}.ts`) ? `${file}.ts` : `${file}/index.ts`,
              ]
            })
      return [[`locales/${locale}`, `${root}/index.ts`], ...blocks]
    }),
  )
}

/** The import specifier of a primitive entry's source, as the workspace resolves it. */
export function primitiveSpecifier(source: string) {
  const path = source
    .replace(/^packages\/primitives\/src\/(components\/)?/, '')
    .replace(/(\/index)?\.tsx?$/, '')
  return `@tc96/primitives/${path}`
}

export const webBarrelPath = `${uiPackageRoot}/src/web/index.ts`

/** What the `web` entry re-exports: every web primitive and the patterns aggregate. */
export function webBarrelModules() {
  return [
    '@tc96/patterns',
    ...Object.values(primitiveEntries()).map(primitiveSpecifier).sort(),
  ]
}

/** Every JS entry of the package: output path without extension to its source. */
export function uiEntries(): Record<string, string> {
  return {
    'tokens/index': `${uiPackageRoot}/src/tokens/index.ts`,
    'core/index': `${uiPackageRoot}/src/core/index.ts`,
    'native/index': `${uiPackageRoot}/src/native/index.ts`,
    'native/router': `${uiPackageRoot}/src/native/router.ts`,
    'native/themes': `${uiPackageRoot}/src/native/themes.ts`,
    'web/index': webBarrelPath,
    ...primitiveEntries(),
    ...patternEntries(),
    ...blockEntries(),
    ...localeEntries(),
  }
}

/** The subpath a consumer imports for an entry: `tokens/index` is `./tokens`. */
export function subpathOf(entry: string) {
  return `./${entry.replace(/\/index$/, '')}`
}

export function packageExports() {
  const exports: Record<string, string | { types: string; default: string }> =
    {}
  for (const entry of Object.keys(uiEntries()).sort())
    exports[subpathOf(entry)] = {
      types: `./${entry}.d.ts`,
      default: `./${entry}.js`,
    }
  return { ...exports, ...cssEntries, './package.json': './package.json' }
}
