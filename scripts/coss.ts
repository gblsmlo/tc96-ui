import { readFile } from 'node:fs/promises'

export const manifestPath = 'packages/primitives/ui.manifest.json'
export const sourceDirectory = 'packages/primitives/src'
export const uiDirectories = ['components', 'hooks', 'lib'] as const

/** Where a manifest path lives in the repo: hooks/ and lib/ sit beside components/. */
export function uiSourcePath(path: string, root = sourceDirectory) {
  return /^(hooks|lib)\//.test(path)
    ? `${root}/${path}`
    : `${root}/components/${path}`
}

/** The manifest path of a repo file under one of the ui directories. */
export function manifestPathOf(file: string, root = sourceDirectory) {
  const relative = file.slice(root.length + 1)
  return relative.startsWith('components/')
    ? relative.slice('components/'.length)
    : relative
}

export interface UiManifestItem {
  origin: 'coss' | 'own'
  /** Theme tokens the item declares; the CLI lists the ones a consumer lacks. */
  cssVars?: Partial<Record<'theme' | 'light' | 'dark', Record<string, string>>>
  css?: Record<string, unknown>
  /** Manifest paths (see uiSourcePath), when the item is not a single `<name>.tsx`. */
  paths?: string[]
}

export interface UiManifest {
  items: Record<string, UiManifestItem>
}

export function manifestPaths(name: string, item: UiManifestItem) {
  return item.paths ?? [`${name}.tsx`]
}

export async function readManifest(root = '.'): Promise<UiManifest> {
  try {
    return JSON.parse(await readFile(`${root}/${manifestPath}`, 'utf8'))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { items: {} }
    throw error
  }
}
