import { existsSync, readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { readAliases } from './config'
import { webEntry } from './manifest'
import { workspacePackages } from './workspace'

const utilsPackage = 'packages/utils'
const stylesheetCandidates = [
  'packages/primitives/src/styles/globals.css',
  'packages/ui/src/styles/globals.css',
]

/**
 * Exports init writes on each package the CLI installs into. ui and patterns
 * come from @tc96/ui, so init creates no primitives or patterns package.
 */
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
  names: { utils: string; core: string; blocks: string },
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
      components: webEntry,
      ui: webEntry,
      utils: names.utils,
      helpers: `${names.core}/helpers`,
      patterns: webEntry,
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
 * Prepares a tc96 monorepo: writes components.json when it is missing, with
 * ui and patterns from @tc96/ui and helpers and blocks in the core and blocks
 * packages, creating either package when absent, and adds the exports each
 * lacks. utils must exist already.
 */
export async function init(root: string): Promise<InitResult> {
  const utils = packageName(root, utilsPackage)
  if (!utils)
    throw new Error(
      `tc96 init expects the tc96-mono layout and cannot find ${utilsPackage}/package.json. Create the ${utilsPackage} package (@tc96/utils, exporting cn), or write components.json yourself to install elsewhere.`,
    )
  const componentsPath = join(root, 'components.json')
  const created = !existsSync(componentsPath)
  const warnings: string[] = []
  const names = {
    utils,
    core:
      packageName(root, packageLayouts.core.directory) ??
      packageLayouts.core.name,
    blocks:
      packageName(root, packageLayouts.blocks.directory) ??
      packageLayouts.blocks.name,
  }
  if (!created) {
    const aliases = readAliases(
      JSON.parse(readFileSync(componentsPath, 'utf8')),
    )
    if (aliases.ui !== webEntry || aliases.patterns !== webEntry)
      warnings.push(
        `components.json points ui to ${aliases.ui} and patterns to ${aliases.patterns}. ui components and patterns now come from @tc96/ui: set aliases.ui, aliases.components and aliases.patterns to ${webEntry} once your code imports them from there.`,
      )
    if (
      aliases.helpers !== `${names.core}/helpers` ||
      aliases.blocks !== names.blocks
    ) {
      warnings.push(
        `components.json points helpers to ${aliases.helpers} and blocks to ${aliases.blocks}, not to ${packageLayouts.core.directory} and ${packageLayouts.blocks.directory}; their exports were left alone. Make each alias resolve through tsconfig paths or package exports.`,
      )
      return { components: 'kept', exportsAdded: [], warnings }
    }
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
  if (created)
    await writeFile(
      componentsPath,
      `${JSON.stringify(defaultComponents(root, names), null, 2)}\n`,
    )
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
