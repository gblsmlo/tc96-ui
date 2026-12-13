import { existsSync, readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { workspacePackages } from './workspace'

const utilsPackage = 'packages/utils'
const stylesheetCandidates = [
  'packages/primitives/src/styles/globals.css',
  'packages/ui/src/styles/globals.css',
]

/** Exports init writes on each package of the four-package layout. */
export const packageLayouts = {
  core: {
    directory: 'packages/core',
    name: '@tc96/core',
    exports: {
      './helpers/*': './src/helpers/*.ts',
      './property-tone': './src/property-tone.ts',
      './composer-query': './src/composer-query.ts',
      './vocabulary': './src/vocabulary.ts',
    },
  },
  primitives: {
    directory: 'packages/primitives',
    name: '@tc96/primitives',
    exports: {
      './*': './src/components/*.tsx',
      './hooks/*': './src/hooks/*.ts',
      './lib/*': './src/lib/*.ts',
    },
  },
  patterns: {
    directory: 'packages/patterns',
    name: '@tc96/patterns',
    exports: {
      '.': './src/index.ts',
      './*/core': './src/*/core.ts',
      './*/parts': './src/*/parts.ts',
      './data-grid/hooks/*': './src/data-grid/hooks/*.ts',
      './data-grid/lib/create-select-column':
        './src/data-grid/lib/create-select-column.tsx',
      './data-grid/lib/*': './src/data-grid/lib/*.ts',
      './data-grid/types': './src/data-grid/types.ts',
      './data-table/data-table-aggregation':
        './src/data-table/data-table-aggregation.ts',
      './data-table/data-table-features':
        './src/data-table/data-table-features.ts',
      './data-table/data-table-types': './src/data-table/data-table-types.ts',
      './data-table/use-data-table': './src/data-table/use-data-table.ts',
      './collection/types/*': './src/collection/types/*.ts',
      './rich-text-editor': './src/rich-text-editor/index.ts',
      './collection-toolbar/view-settings/components':
        './src/collection-toolbar/view-settings/components/index.ts',
      './collection-toolbar/view-switcher/components':
        './src/collection-toolbar/view-switcher/components/index.ts',
      './record-dialog/hooks/*': './src/record-dialog/hooks/*.ts',
      './*': './src/*.tsx',
    },
  },
  blocks: {
    directory: 'packages/blocks',
    name: '@tc96/blocks',
    exports: {
      './*': './src/*/index.ts',
      './*-definition': './src/*-definition.ts',
    },
  },
} as const

function packageName(root: string, directory: string) {
  const path = join(root, directory, 'package.json')
  if (!existsSync(path)) return undefined
  const name = JSON.parse(readFileSync(path, 'utf8')).name
  return typeof name === 'string' ? name : undefined
}

async function ensurePackage(
  root: string,
  directory: string,
  name: string,
  exports: Record<string, string>,
) {
  const manifestPath = join(root, directory, 'package.json')
  if (!existsSync(manifestPath)) {
    await mkdir(join(root, directory), { recursive: true })
    await writeFile(
      manifestPath,
      `${JSON.stringify({ name, private: true, type: 'module', exports }, null, 2)}\n`,
    )
    return Object.keys(exports)
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  const current: Record<string, unknown> =
    manifest.exports && typeof manifest.exports === 'object'
      ? manifest.exports
      : {}
  const added: string[] = []
  for (const [key, target] of Object.entries(exports))
    if (!(key in current)) {
      current[key] = target
      added.push(key)
    }
  if (added.length)
    await writeFile(
      manifestPath,
      `${JSON.stringify({ ...manifest, exports: current }, null, 2)}\n`,
    )
  return added
}

export function defaultComponents(
  root: string,
  names: {
    primitives: string
    utils: string
    core: string
    patterns: string
    blocks: string
  },
) {
  const stylesheet = stylesheetCandidates.find((path) =>
    existsSync(join(root, path)),
  )
  return {
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'new-york',
    rsc: false,
    tsx: true,
    tailwind: {
      config: '',
      css: stylesheet ?? '',
      baseColor: 'neutral',
      cssVariables: true,
    },
    aliases: {
      components: names.primitives,
      ui: names.primitives,
      utils: names.utils,
      lib: `${names.primitives}/lib`,
      hooks: `${names.primitives}/hooks`,
      helpers: `${names.core}/helpers`,
      patterns: names.patterns,
      blocks: names.blocks,
    },
  }
}

export interface InitResult {
  components: 'created' | 'kept'
  exportsAdded: string[]
  warnings: string[]
}

/**
 * Prepares a tc96 monorepo: writes components.json for the four packages
 * (core, primitives, patterns, blocks) and utils when it is missing, creating
 * any of the four that are absent, and adds the exports each package lacks.
 */
export async function init(root: string): Promise<InitResult> {
  const utils = packageName(root, utilsPackage)
  if (!utils)
    throw new Error(
      `tc96 init expects the tc96-mono layout and cannot find ${utilsPackage}/package.json. Create the ${utilsPackage} package (@tc96/utils, exporting cn), or write components.json yourself to install elsewhere.`,
    )
  const componentsPath = join(root, 'components.json')
  const created = !existsSync(componentsPath)
  const configuredUi = created
    ? undefined
    : JSON.parse(readFileSync(componentsPath, 'utf8'))?.aliases?.ui
  const warnings: string[] = []
  const primitivesName = packageName(root, packageLayouts.primitives.directory)
  const legacyUi =
    configuredUi === '@tc96/ui' && configuredUi !== primitivesName
  if (
    !created &&
    !legacyUi &&
    configuredUi !== packageLayouts.primitives.name &&
    configuredUi !== primitivesName
  ) {
    warnings.push(
      `components.json points ui to ${configuredUi}, not to ${packageLayouts.primitives.directory} (${packageLayouts.primitives.name}); its exports were left alone. Make each alias resolve through tsconfig paths or package exports.`,
    )
    return { components: 'kept', exportsAdded: [], warnings }
  }
  const exportsAdded: string[] = []
  for (const layout of Object.values(packageLayouts))
    exportsAdded.push(
      ...(await ensurePackage(
        root,
        layout.directory,
        layout.name,
        layout.exports,
      )),
    )
  const names = {
    primitives:
      packageName(root, packageLayouts.primitives.directory) ??
      packageLayouts.primitives.name,
    utils,
    core:
      packageName(root, packageLayouts.core.directory) ??
      packageLayouts.core.name,
    patterns:
      packageName(root, packageLayouts.patterns.directory) ??
      packageLayouts.patterns.name,
    blocks:
      packageName(root, packageLayouts.blocks.directory) ??
      packageLayouts.blocks.name,
  }
  if (created || legacyUi) {
    const defaults = defaultComponents(root, names)
    if (created)
      await writeFile(componentsPath, `${JSON.stringify(defaults, null, 2)}\n`)
    else {
      const current = JSON.parse(readFileSync(componentsPath, 'utf8'))
      await writeFile(
        componentsPath,
        `${JSON.stringify(
          {
            ...current,
            aliases: {
              ...defaults.aliases,
              ...current.aliases,
              ui: defaults.aliases.ui,
              components: defaults.aliases.components,
              lib: defaults.aliases.lib,
              hooks: defaults.aliases.hooks,
              helpers: defaults.aliases.helpers,
              patterns: defaults.aliases.patterns,
              blocks: defaults.aliases.blocks,
            },
          },
          null,
          2,
        )}\n`,
      )
      warnings.push(
        'components.json pointed ui at @tc96/ui; aliases now point at core, primitives, patterns and blocks.',
      )
    }
  }
  const listed = new Set(
    workspacePackages(root).map(({ directory }) => directory),
  )
  for (const directory of [
    utilsPackage,
    ...Object.values(packageLayouts).map(({ directory }) => directory),
  ])
    if (!listed.has(directory))
      warnings.push(
        `${directory} is not in the root package.json workspaces; add it so the aliases resolve.`,
      )
  return {
    components: created ? 'created' : 'kept',
    exportsAdded,
    warnings,
  }
}
