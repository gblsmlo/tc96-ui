export interface CossRegistryItem {
  name: string
  dependencies?: string[]
  registryDependencies?: string[]
  files: { path: string; content: string }[]
  cssVars?: Partial<Record<'theme' | 'light' | 'dark', Record<string, string>>>
  css?: Record<string, unknown>
  envVars?: Record<string, string>
  devDependencies?: string[]
  tailwind?: Record<string, unknown>
}

export interface CossAliases {
  ui: string
  utils: string
  hooks?: string
  lib?: string
  helpers?: string
}

/** The only change allowed on top of COSS: its registry aliases become ours; the repo's own aliases become the given ones. */
export function normalizeImports(
  content: string,
  aliases: CossAliases = {
    ui: '@tc96/primitives',
    utils: '@tc96/utils',
    hooks: '@tc96/primitives/hooks',
    lib: '@tc96/primitives/lib',
    helpers: '@tc96/core/helpers',
  },
) {
  const hooks = aliases.hooks ?? `${aliases.ui}/hooks`
  const lib = aliases.lib ?? `${aliases.ui}/lib`
  const helpers = aliases.helpers ?? `${aliases.ui}/helpers`
  const corePackage = helpers.endsWith('/helpers')
    ? helpers.slice(0, -'/helpers'.length)
    : helpers
  return content
    .replace(
      /(["'])@\/(?:registry\/default\/)?lib\/utils\1/g,
      `$1${aliases.utils}$1`,
    )
    .replace(/(["'])@\/registry\/default\/hooks\//g, `$1${hooks}/`)
    .replace(/(["'])@\/registry\/default\/lib\//g, `$1${lib}/`)
    .replace(
      /(["'])@\/registry\/default\/(?:ui\/)?([^"']+)\1/g,
      `$1${aliases.ui}/$2$1`,
    )
    .replace(/(["'])@tc96\/utils\1/g, `$1${aliases.utils}$1`)
    .replace(/(["'])@tc96\/(?:ui|primitives|core)\/helpers\//g, `$1${helpers}/`)
    .replace(
      /(["'])@tc96\/core\/(property-tone|composer-query|vocabulary)\1/g,
      `$1${corePackage}/$2$1`,
    )
    .replace(/(["'])@tc96\/(?:ui|primitives)\/hooks\//g, `$1${hooks}/`)
    .replace(/(["'])@tc96\/(?:ui|primitives)\/lib\//g, `$1${lib}/`)
    .replace(/(["'])@tc96\/(?:ui|primitives)\//g, `$1${aliases.ui}/`)
}

/**
 * ui items to install, following registryDependencies and skipping the
 * components the consumer already has.
 */
export async function resolveItems(
  dependencies: string[],
  load: (name: string) => Promise<CossRegistryItem>,
  installed: (name: string) => boolean,
) {
  const queue = [...dependencies]
  const items = new Map<string, CossRegistryItem>()
  while (queue.length) {
    const dependency = queue.shift() as string
    const [, name] = dependency.match(/^(?:@(?:coss|ui)\/)?([a-z0-9-]+)$/) ?? []
    if (!name)
      throw new Error(`Unsupported ui registry dependency: ${dependency}`)
    if (items.has(name) || installed(name)) continue
    const item = await load(name)
    if (item.name !== name)
      throw new Error(`ui item ${name} is published as ${item.name}`)
    items.set(name, item)
    queue.push(...(item.registryDependencies ?? []))
  }
  return [...items.values()].sort((a, b) => a.name.localeCompare(b.name))
}
