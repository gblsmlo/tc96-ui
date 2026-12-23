import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { readFile, realpath } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'
import { checkCompatibility } from './check-compatibility'
import { findProjectRoot, readInstallConfig, readStylesheet } from './config'
import {
  dependencyTarget,
  detectPackageManager,
  installCommand,
  installDependencies,
  missingDependencies,
} from './dependencies'
import { diffLines, planFiles, targetPath, writeFiles } from './files'
import { init } from './init'
import {
  blockNames,
  combineItems,
  isBlock,
  type PublishedItem,
  prepareItem,
  publishedMessage,
  type RegistryItem,
  rewriteRepoSpecifier,
  selectItems,
  uiPackage,
  unknownBlockMessage,
  webEntry,
} from './manifest'
import { promptConfig, renderPrompt } from './prompt'
import {
  renderConsumerGuide,
  selectTemplate,
  type TemplateItem,
  templatePrefix,
} from './template-graph'
import {
  planTheme,
  readTheme,
  type ThemePlan,
  themeNames,
  writeTheme,
} from './theme'

const defaultRegistryDirectory = join(
  dirname(fileURLToPath(import.meta.url)),
  'registry',
)
const themeList =
  themeNames(defaultRegistryDirectory).join(' ') || 'none in this build'
const templateList =
  readTemplates(defaultRegistryDirectory)
    .flatMap(({ graph, name }) => [
      name,
      ...graph.pages.map((page) => `${name}/${page.name}`),
    ])
    .join(' ') || 'none in this build'
const help = `Usage: tc96 init [options]

writes components.json with the tc96-mono layout and adds the missing exports of the core and blocks packages

Options:
  --cwd <path>    the working directory. defaults to the current directory.
  -h, --help      display help for command

Usage: tc96 add [options] [items...]

installs blocks as source, with the helpers and npm dependencies they need.
ui components and patterns come from the ${uiPackage} package: the blocks import them from ${webEntry}.

Arguments:
  items           the blocks to install, or templates/<template>[/<page>]: the blocks
                  of its pages, and a guide with how they work together

Options:
  --cwd <path>    the working directory. defaults to the current directory.
  --dry-run       list what would change without writing files.
  --view          print the new files without writing them.
  --diff          print the changes to existing files without writing them.
  --yes           preserve existing files that differ without asking.
  --overwrite     replace existing files that differ without asking.
  --force         install even when the blocks do not type-check against your project.
  --theme <name>  also install a theme. see add --theme.
  --prompt        print the assembly prompt of each block, or the guide of a template, with your aliases, without writing files.
  -h, --help      display help for command

Blocks: ${blockNames.join(' ')}

Templates: ${templateList}

Usage: tc96 add --theme <name> [options] [items...]

installs one theme as your only theme

Options:
  --cwd <path>    the working directory. defaults to the current directory.
  --dry-run       list what would change without writing files.
  --view          print the new files without writing them.
  --yes           change your CSS without asking.
  -h, --help      display help for command

Themes: ${themeList}
`
async function main() {
  const args = process.argv.slice(2)
  if (!args.length || args.includes('--help') || args.includes('-h')) {
    console.log(help)
    return
  }
  const command = args.shift()
  if (command === 'init') {
    const cwdIndex = args.indexOf('--cwd')
    const unknown = args.filter(
      (argument, index) =>
        argument !== '--cwd' && !(cwdIndex !== -1 && index === cwdIndex + 1),
    )
    if (unknown.length) throw new Error(`Unsupported option: ${unknown[0]}`)
    const value = cwdIndex === -1 ? undefined : args[cwdIndex + 1]
    if (cwdIndex !== -1 && (!value || value.startsWith('--')))
      throw new Error('Missing value for --cwd')
    const result = await init(resolve(value ?? process.cwd()))
    for (const warning of result.warnings) console.warn(warning)
    console.log(
      result.components === 'created'
        ? `Wrote components.json with the tc96-mono layout: ui and patterns come from ${webEntry}; edit its aliases to install blocks elsewhere.`
        : 'Kept the existing components.json.',
    )
    console.log(
      result.exportsAdded.length
        ? `Added exports: ${result.exportsAdded.join(', ')}.`
        : 'The core and blocks packages already export every layer.',
    )
    console.log(
      `Add the package the blocks import: bun add ${uiPackage} (or your package manager's add).`,
    )
    return
  }
  if (command !== 'add') throw new Error(help)
  let cwd = process.cwd()
  let registryDirectory = defaultRegistryDirectory
  const names: string[] = []
  const flags = new Set<string>()
  let force = false
  let themeName: string | undefined
  for (let i = 0; i < args.length; i++) {
    const argument = args[i]
    if (!argument) throw new Error('Missing argument')
    if (['--cwd', '--registry-dir', '--theme'].includes(argument)) {
      const value = args[++i]
      if (!value || value.startsWith('--'))
        throw new Error(`Missing value for ${argument}`)
      if (argument === '--cwd') cwd = resolve(value)
      else if (argument === '--theme') themeName = value
      else registryDirectory = resolve(value)
    } else if (argument === '--force') force = true
    else if (
      [
        '--dry-run',
        '--diff',
        '--view',
        '--yes',
        '--preserve-existing',
        '--overwrite',
        '--prompt',
      ].includes(argument)
    )
      flags.add(argument)
    else if (argument.startsWith('-'))
      throw new Error(`Unsupported option: ${argument}`)
    else names.push(argument)
  }
  cwd = findProjectRoot(cwd)
  if (flags.has('--prompt')) {
    const others = [
      ...[...flags].filter((flag) => flag !== '--prompt'),
      ...(force ? ['--force'] : []),
      ...(themeName ? ['--theme'] : []),
    ]
    if (others.length)
      throw new Error(`--prompt cannot be combined with ${others[0]}`)
    console.log(await blockPrompts(cwd, registryDirectory, names))
    return
  }
  if (themeName) {
    await installTheme(cwd, registryDirectory, themeName, flags)
    if (!names.length) return
  }
  const published = await readPublished(registryDirectory)
  const refused = names.flatMap((name) => published.get(name) ?? [])
  if (refused.length)
    throw new Error(refused.map(publishedMessage).join('\n\n'))
  const templates = readTemplates(registryDirectory)
  const guides = names
    .filter((name) => name.startsWith(templatePrefix))
    .map((name) => selectTemplate(name, templates))
  const selected = selectItems([
    ...new Set([
      ...names.filter((name) => !name.startsWith(templatePrefix)),
      ...guides.flatMap(({ blocks }) => blocks),
    ]),
  ])
  const configuration = await readInstallConfig(cwd, { blocks: true })
  for (const warning of configuration.warnings) console.warn(warning)
  const items = await Promise.all(
    selected.map(
      async (name) =>
        JSON.parse(
          await readFile(join(registryDirectory, `${name}.json`), 'utf8'),
        ) as RegistryItem,
    ),
  )
  const workspace = await realpath(cwd)
  const show = (path: string) => relative(workspace, path)
  const item = prepareItem(combineItems(items), configuration)
  for (const file of item.files) {
    let ancestor = targetPath(workspace, file.target)
    while (!existsSync(ancestor)) ancestor = dirname(ancestor)
    const location = relative(workspace, await realpath(ancestor))
    if (
      location.startsWith('..') ||
      resolve(workspace, location) === dirname(workspace)
    )
      throw new Error(`Target escapes the consumer workspace: ${file.target}`)
  }
  const preview = ['--dry-run', '--diff', '--view'].some((flag) =>
    flags.has(flag),
  )
  const project = configuration.paths.blocks
  const before = await checkCompatibility(workspace, item, false, { project })
  console.log(
    `Compatibility: ${before.status}. ${before.existingFiles.length} existing files; no automatic overwrite.`,
  )
  const hidden = new Set([...before.pending, ...before.deferred])
  for (const diagnostic of before.diagnostics
    .filter((line) => !hidden.has(line))
    .slice(0, 12))
    console.log(diagnostic)
  if (before.pending.length)
    console.log(
      `${before.pending.length} dependencies are not installed yet, so ${before.deferred.length} diagnostics about them were hidden; their types are checked after installation:\n${before.pending.map((line) => `  ${line.split(' ')[0]}`).join('\n')}`,
    )
  else if (before.deferred.length)
    console.log(
      `${before.deferred.length} diagnostics about modules that are not installed yet were hidden; they are checked after installation.`,
    )
  if (before.status === 'incompatible') {
    if (!force)
      throw new Error(
        'The blocks do not type-check against your project, so nothing was installed. Fix the diagnostics above or pass --force to install anyway.',
      )
    console.warn('Incompatible, installing anyway because of --force.')
  }
  const planned = await planFiles(workspace, item.files)
  const target = dependencyTarget(workspace, project ?? '.')
  const dependencies = missingDependencies(workspace, item.dependencies, target)
  if (preview) {
    const labels = {
      create: 'create',
      unchanged: 'unchanged',
      conflict: 'exists and differs, preserved unless you approve',
    }
    for (const file of planned)
      console.log(`${labels[file.status]}: ${show(file.path)}`)
    if (flags.has('--view'))
      for (const file of planned.filter(({ status }) => status !== 'unchanged'))
        console.log(`--- ${show(file.path)}\n${file.content}`)
    if (flags.has('--diff'))
      for (const file of planned.filter(({ status }) => status === 'conflict'))
        console.log(
          `--- ${show(file.path)}\n${diffLines(file.current ?? '', file.content)}`,
        )
    console.log(
      dependencies.length
        ? `Dependencies to install: ${installCommand(workspace, detectPackageManager(workspace), dependencies, target).join(' ')}`
        : 'Every npm dependency is already installed.',
    )
    return
  }
  const overwrite = flags.has('--overwrite')
  const preserve = flags.has('--yes') || flags.has('--preserve-existing')
  if (overwrite && preserve)
    throw new Error('--overwrite cannot be combined with --yes')
  const conflicts = planned.filter((file) => file.status === 'conflict')
  if (conflicts.length && !overwrite && !preserve && !process.stdin.isTTY)
    throw new Error(
      `${conflicts.length} existing files differ from the registry and there is no terminal to ask:\n${conflicts.map((file) => `  ${show(file.path)}`).join('\n')}\nPass --overwrite to replace them or --yes to keep them.`,
    )
  const terminal =
    process.stdin.isTTY && !overwrite && !preserve
      ? createInterface({ input: process.stdin, output: process.stdout })
      : undefined
  const result = await writeFiles(
    planned,
    overwrite
      ? async () => true
      : terminal &&
          (async (path) =>
            /^y(es)?$/i.test(
              (
                await terminal.question(
                  `${show(path)} differs from the registry. Overwrite it? (y/N) `,
                )
              ).trim(),
            )),
  ).finally(() => terminal?.close())
  console.log(`Wrote ${result.written.length} files.`)
  if (result.preserved.length)
    console.log(
      `Preserved ${result.preserved.length} existing files that differ from the registry:\n${result.preserved.map((path) => `  ${show(path)}`).join('\n')}`,
    )
  if (dependencies.length) installDependencies(workspace, dependencies, target)
  const after = await checkCompatibility(workspace, item, true, { project })
  console.log(`Installed TypeScript compatibility: ${after.status}.`)
  if (after.status !== 'compatible') {
    for (const diagnostic of after.diagnostics.slice(0, 20))
      console.error(diagnostic)
    throw new Error(
      'Installation requires consumer fixes; see diagnostics above. Preserved files were not overwritten automatically.',
    )
  }
  console.log(
    `Installed: ${selected.join(', ')}. They import ui components and patterns from ${webEntry}. Visual and behavioral compatibility still require consumer validation.`,
  )
  for (const guide of guides)
    console.log(
      `\n${renderConsumerGuide(guide, (specifier) => rewriteRepoSpecifier(specifier, configuration))}`,
    )
}
function readTemplates(registryDirectory: string): TemplateItem[] {
  const directory = join(registryDirectory, 'templates')
  if (!existsSync(directory)) return []
  return readdirSync(directory)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map(
      (file) =>
        JSON.parse(readFileSync(join(directory, file), 'utf8')) as TemplateItem,
    )
}
/** Items of the layers @tc96/ui publishes, by the name tc96 add refuses. */
async function readPublished(registryDirectory: string) {
  const path = join(registryDirectory, 'published.json')
  if (!existsSync(path)) return new Map<string, PublishedItem>()
  const { items } = JSON.parse(await readFile(path, 'utf8')) as {
    items: PublishedItem[]
  }
  return new Map(items.map((item) => [item.name, item]))
}
async function blockPrompts(
  cwd: string,
  registryDirectory: string,
  names: string[],
) {
  if (!names.length) throw new Error('Choose at least one block.')
  const published = await readPublished(registryDirectory)
  for (const name of names) {
    const item = published.get(name)
    if (item) throw new Error(publishedMessage(item))
    if (name.startsWith(templatePrefix)) continue
    if (!isBlock(name)) throw new Error(unknownBlockMessage(name))
  }
  const { config, source } = await promptConfig(cwd, true)
  const templates = readTemplates(registryDirectory)
  const prompts = await Promise.all(
    names.map(async (name) => {
      if (name.startsWith(templatePrefix))
        return renderConsumerGuide(
          selectTemplate(name, templates),
          (specifier) => rewriteRepoSpecifier(specifier, config),
        )
      const item = JSON.parse(
        await readFile(join(registryDirectory, `${name}.json`), 'utf8'),
      ) as RegistryItem
      if (!item.prompt)
        throw new Error(`${name} has no assembly prompt in this registry.`)
      return renderPrompt(item.prompt, config, source)
    }),
  )
  return prompts.join('\n\n')
}

async function installTheme(
  cwd: string,
  registryDirectory: string,
  name: string,
  flags: Set<string>,
) {
  const item = await readTheme(registryDirectory, name)
  const stylesheetPath = await readStylesheet(cwd)
  if (!stylesheetPath || !existsSync(join(cwd, stylesheetPath)))
    throw new Error(
      'components.json names no readable tailwind.css; set tailwind.css to the stylesheet that imports Tailwind.',
    )
  const plan = await planTheme(
    registryDirectory,
    join(cwd, stylesheetPath),
    item,
  )
  const show = (path: string) => relative(cwd, path)
  const changes = themeChanges(plan, show)
  if (flags.has('--dry-run') || flags.has('--diff') || flags.has('--view')) {
    for (const change of changes) console.log(change)
    if (flags.has('--view'))
      console.log(`--- ${show(plan.themePath)}\n${plan.themeCss}`)
    return
  }
  if (!changes.length) {
    console.log(`Theme ${name} is already installed.`)
    return
  }
  if (!flags.has('--yes')) {
    if (!process.stdin.isTTY)
      throw new Error(
        `Installing theme ${name} changes your CSS:\n${changes.join('\n')}\nPass --yes to apply.`,
      )
    const terminal = createInterface({
      input: process.stdin,
      output: process.stdout,
    })
    const answer = await terminal
      .question(`${changes.join('\n')}\nInstall theme ${name}? (y/N) `)
      .finally(() => terminal.close())
    if (!/^y(es)?$/i.test(answer.trim())) {
      console.log(`Theme ${name} was not installed.`)
      return
    }
  }
  await writeTheme(plan)
  console.log(`Installed theme ${name}.`)
}

function themeChanges(plan: ThemePlan, show: (path: string) => string) {
  const changes: string[] = []
  if (plan.themeStatus === 'create')
    changes.push(`create: ${show(plan.themePath)}`)
  if (plan.themeStatus === 'conflict')
    changes.push(
      `overwrite: ${show(plan.themePath)}, which differs from the registry`,
    )
  if (plan.stylesheetChanged)
    changes.push(
      `update: ${show(plan.stylesheetPath)}, importing only this theme`,
    )
  if (plan.replaced)
    changes.push(
      `remove: ${show(plan.replaced.path)}, the replaced ${plan.replaced.name} theme`,
    )
  return changes
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
