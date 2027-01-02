import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

export interface Selection {
  /** Story folders relative to `apps/storybook`, each ending in `/` (TEST-SCOPE-02). */
  filters: string[]
  files: number
  shards: number
  /** Changed files that no story folder answers for. */
  unmatched: string[]
}

/** The units that import each unit at runtime. */
export type Dependents = Map<string, Set<string>>

const root = path.resolve(import.meta.dir, '..')
const storybook = path.join(root, 'apps/storybook')

// A test page of Chromium closes by itself on the CI runner after 32 or more files of patterns and blocks.
export const FILES_PER_SHARD = 30
export const MAX_SHARDS = 12

const DRAWS_EVERY_STORY = [
  /^apps\/storybook\/\.storybook\//,
  /^apps\/storybook\/src\/(config|mocks|test-utils)\//,
  /^apps\/storybook\/(package\.json|vite\.config\.ts|vitest\.config\.ts)$/,
  /^packages\/(core|tokens|themes|utils)\/src\//,
  /^packages\/locales\/src\/(?!pt-BR\/blocks\/)/,
  /^bun\.lock$/,
]

const isTest = (file: string) => /\.test\.tsx?$|\/test\//.test(file)

/** The story folder or source folder a file belongs to: `patterns/list`, `primitives/button`, `stories/primitives/gauge-ring`. */
export function unitOf(file: string): string | undefined {
  const story = file.match(
    /^apps\/storybook\/src\/(patterns|primitives|blocks|foundations)\/([^/]+)\//,
  )
  if (story) return `stories/${story[1]}/${story[2]}`
  const blockTexts = file.match(
    /^packages\/locales\/src\/pt-BR\/blocks\/([^/]+)\//,
  )
  if (blockTexts) return `blocks/${blockTexts[1]}`
  const component = file.match(
    /^packages\/primitives\/src\/components\/([^/.]+)/,
  )
  if (component) return `primitives/${component[1]}`
  const source = file.match(
    /^packages\/(primitives|patterns|blocks)\/src\/([^/]+)\//,
  )
  return source ? `${source[1]}/${source[2]}` : undefined
}

export function reach(dependents: Dependents, seeds: string[]): Set<string> {
  const reached = new Set(seeds)
  const queue = [...seeds]
  for (let unit = queue.pop(); unit !== undefined; unit = queue.pop())
    for (const next of dependents.get(unit) ?? [])
      if (!reached.has(next)) {
        reached.add(next)
        queue.push(next)
      }
  return reached
}

const storyFolder = (unit: string) =>
  `src/${unit.startsWith('stories/') ? unit.slice('stories/'.length) : unit}/`

const countStories = (folder: string) =>
  existsSync(path.join(storybook, folder))
    ? [
        ...new Bun.Glob('**/*.stories.tsx').scanSync({
          cwd: path.join(storybook, folder),
        }),
      ].length
    : 0

export function select(
  changed: string[],
  dependents: Dependents,
  count: (folder: string) => number = countStories,
): Selection {
  const sized = (folders: string[], unmatched: string[]): Selection => {
    const filters = folders.filter((folder) => count(folder) > 0).sort()
    const files = filters.reduce((total, folder) => total + count(folder), 0)
    const shards = Math.min(MAX_SHARDS, Math.ceil(files / FILES_PER_SHARD))
    return { filters, files, shards, unmatched }
  }
  const sources = changed.filter((file) => !isTest(file))
  if (sources.some((file) => DRAWS_EVERY_STORY.some((rule) => rule.test(file))))
    return sized(['src/'], [])
  const seeds = sources.flatMap((file) => unitOf(file) ?? [])
  const folders = [...new Set([...reach(dependents, seeds)].map(storyFolder))]
  const unmatched = sources.filter(
    (file) => /^(packages|apps\/storybook)\//.test(file) && !unitOf(file),
  )
  return sized(folders, unmatched)
}

/**
 * Reads the runtime imports between folders. An import of the `@tc96/patterns` barrel is left out: it names no folder,
 * and following it would select every story (TEST-SCOPE-05).
 */
export async function readDependents(): Promise<Dependents> {
  const transpiler = new Bun.Transpiler({ loader: 'tsx' })
  const dependents: Dependents = new Map()
  for (const base of [
    'packages/primitives/src',
    'packages/patterns/src',
    'apps/storybook/src/primitives',
    'apps/storybook/src/patterns',
  ])
    for (const name of new Bun.Glob('**/*.{ts,tsx}').scanSync({
      cwd: path.join(root, base),
    })) {
      const file = `${base}/${name}`
      const unit = unitOf(file)
      if (!unit || isTest(file)) continue
      const text = readFileSync(path.join(root, file), 'utf8')
      for (const { path: specifier } of transpiler.scanImports(text)) {
        if (!/^(\.|@tc96\/(primitives|patterns)\/)/.test(specifier)) continue
        const resolved = Bun.resolveSync(
          specifier,
          path.dirname(path.join(root, file)),
        )
        const owner = unitOf(path.relative(root, resolved))
        if (!owner || owner === unit) continue
        const users = dependents.get(owner) ?? new Set()
        dependents.set(owner, users.add(unit))
      }
    }
  return dependents
}

function changedFiles(base: string): string[] {
  const git = (...args: string[]) => {
    const { status, stdout, stderr } = spawnSync('git', args, {
      cwd: root,
      encoding: 'utf8',
    })
    if (status !== 0) throw new Error(`git ${args.join(' ')}: ${stderr}`)
    return stdout.split('\0').filter(Boolean)
  }
  const [mergeBase = ''] = git('merge-base', base, 'HEAD')
  return [
    ...git('diff', '--name-only', '--no-renames', '-z', mergeBase.trim()),
    ...git('ls-files', '--others', '--exclude-standard', '-z'),
  ]
}

async function main(): Promise<void> {
  const args = process.argv.slice(2)
  const base =
    args.find((arg) => arg.startsWith('--base='))?.slice('--base='.length) ??
    'origin/main'
  const selection = select(changedFiles(base), await readDependents())
  if (args.includes('--json')) {
    console.log(JSON.stringify(selection))
    return
  }
  console.log(
    `${selection.files} story files in ${selection.filters.length} folders, ${selection.shards} shards in CI`,
  )
  for (const folder of selection.filters) console.log(`  ${folder}`)
  for (const file of selection.unmatched)
    console.log(`  left to the release run: ${file}`)
  if (args.includes('--list') || selection.filters.length === 0) return
  const { status } = spawnSync(
    'bunx',
    [
      'vitest',
      'run',
      '--project=storybook',
      '--maxWorkers=2',
      ...selection.filters,
    ],
    { cwd: storybook, stdio: 'inherit' },
  )
  process.exit(status ?? 1)
}

if (import.meta.main) await main()
