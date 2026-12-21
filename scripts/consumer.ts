import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import ts from 'typescript'
import { readAliases, resolveAliasPath } from '../packages/registry/src/config'
import { files } from './files'
import { uiDist } from './ui-package'

export const npmCache = resolve('.test-output/npm-cache')

export function run(command: string[], cwd = process.cwd(), capture = false) {
  const executable = command[0]
  if (!executable) throw new Error('Command is empty')
  const result = spawnSync(executable, command.slice(1), {
    cwd,
    env: { ...process.env, CI: 'true', npm_config_cache: npmCache },
    stdio: capture ? 'pipe' : 'inherit',
    encoding: 'utf8',
  })
  if (result.status !== 0)
    throw new Error(
      `${command.join(' ')} failed (${result.status}): ${result.stderr ?? result.error ?? ''}`,
    )
  return result.stdout ?? ''
}
export async function json(path: string, value: unknown) {
  await mkdir(resolve(path, '..'), { recursive: true })
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`)
}
export async function pack(directory: string) {
  const destination = resolve('.test-output/tarballs')
  await mkdir(destination, { recursive: true })
  const result = JSON.parse(
    run(
      ['npm', 'pack', '--json', '--pack-destination', destination],
      directory,
      true,
    ),
  )
  return join(destination, result[0].filename)
}

function requirePrerequisites() {
  const npm = spawnSync('npm', ['--version'], { stdio: 'ignore' })
  if (npm.error || npm.status !== 0)
    throw new Error(
      'npm is not on PATH. Add its directory to PATH (on macOS with Homebrew, /opt/homebrew/bin) and run the command again.',
    )
  if (!existsSync(resolve('dist/cli/package.json')))
    throw new Error(
      'dist/cli is not built. Run `bun run build` and run the command again.',
    )
}

/** Builds dist/ui and packs it the way npm publish would. */
export async function packUi() {
  run(['bun', 'scripts/build-ui.ts'])
  const destination = resolve('.test-output/tarballs')
  await mkdir(destination, { recursive: true })
  const name = run(
    ['bun', 'pm', 'pack', '--quiet', '--destination', destination],
    resolve(uiDist),
    true,
  )
    .trim()
    .split('\n')
    .at(-1)
    ?.split('/')
    .at(-1)
  const tarball = join(destination, name ?? '')
  if (!name || !existsSync(tarball))
    throw new Error(`bun pm pack wrote no tarball in ${destination}`)
  return tarball
}

export interface Consumer {
  root: string
  /** Directory the blocks alias resolves to, relative to root. */
  blocks: string
  /** Directory the helpers alias resolves to, relative to root. */
  helpers: string
}

// Copies apps/example and installs the packed @tc96/ui and @tc96/cli into it,
// as an app outside the monorepo gets them from npm.
export async function createConsumer(name: string): Promise<Consumer> {
  requirePrerequisites()
  const root = join(tmpdir(), 'tc96-consumers', name)
  await rm(root, { recursive: true, force: true })
  await cp(resolve('apps/example'), root, {
    recursive: true,
    filter: (source) => !source.includes('/node_modules'),
  })
  const aliases = readAliases(
    JSON.parse(await readFile(join(root, 'components.json'), 'utf8')),
  )
  const config = ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
  const blocks = resolveAliasPath(root, aliases.blocks, options)
  const helpers = resolveAliasPath(root, aliases.helpers, options)
  const ui = await packUi()
  const published = JSON.parse(
    await readFile(join(uiDist, 'package.json'), 'utf8'),
  )
  const optional = Object.keys(published.peerDependenciesMeta ?? {})
  const manifest = JSON.parse(
    await readFile(join(root, 'package.json'), 'utf8'),
  )
  manifest.name = `tc96-${name}`
  manifest.dependencies = {
    ...Object.fromEntries(
      Object.entries(published.peerDependencies).filter(
        ([peer]) => !optional.includes(peer),
      ),
    ),
    ...manifest.dependencies,
    '@tc96/ui': `file:${ui}`,
    '@tc96/cli': `file:${await pack(resolve('dist/cli'))}`,
  }
  await json(join(root, 'package.json'), manifest)
  run(['npm', 'install', '--no-audit', '--no-fund'], root)
  return { root, blocks, helpers }
}

/** Content hash of every file under a consumer directory. */
export async function snapshot(root: string, directory: string) {
  const result: Record<string, string> = {}
  for (const file of await files(join(root, directory)))
    result[relative(root, file)] = createHash('sha256')
      .update(await readFile(file))
      .digest('hex')
  return result
}

/** Runs the packed CLI with the given arguments in the consumer. */
export function cli(consumer: Consumer, args: string[]) {
  return spawnSync(
    'node',
    [
      join(consumer.root, 'node_modules/@tc96/cli/cli.js'),
      ...args,
      '--cwd',
      consumer.root,
    ],
    {
      cwd: consumer.root,
      env: { ...process.env, CI: 'true', npm_config_cache: npmCache },
      encoding: 'utf8',
    },
  )
}

/**
 * Installs blocks with the packed CLI, then checks what a consumer install
 * must guarantee: the consumer's own ui folder is untouched, the installed
 * files import ui and patterns only from @tc96/ui/web, and everything
 * type-checks against the packed package. Returns the installed files.
 */
export async function installBlocks(consumer: Consumer, blocks: string[]) {
  const before = await snapshot(consumer.root, 'packages/ui')
  run(
    [
      'node',
      join(consumer.root, 'node_modules/@tc96/cli/cli.js'),
      'add',
      ...blocks,
      '--cwd',
      consumer.root,
      '--yes',
    ],
    consumer.root,
  )
  const after = await snapshot(consumer.root, 'packages/ui')
  if (JSON.stringify(after) !== JSON.stringify(before))
    throw new Error('The CLI changed the consumer packages/ui')
  const installed = (
    await Promise.all(
      [consumer.blocks, consumer.helpers]
        .map((directory) => join(consumer.root, directory))
        .filter((directory) => existsSync(directory))
        .map((directory) => files(directory)),
    )
  ).flat()
  for (const file of installed) {
    const content = await readFile(file, 'utf8')
    const leaked = content.match(/['"](@tc96\/(?!ui\/web['"])[^'"]*)['"]/)
    if (leaked)
      throw new Error(
        `${relative(consumer.root, file)} still imports ${leaked[1]}`,
      )
  }
  run([join(consumer.root, 'node_modules/.bin/tsc'), '--noEmit'], consumer.root)
  return installed
}

export async function saveReport(name: string, value: unknown) {
  await json(resolve(`.test-output/${name}.json`), value)
}
