import { expect, test } from 'bun:test'
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import {
  blockIndexes,
  indexExports,
  indexModules,
  planBlockIndexes,
} from './block-index'
import { blockNames, blockSources, type PromptSource } from './manifest'

const fixture = (name: string) => join(import.meta.dir, '..', 'fixtures', name)
const installRegistryDirectory = fixture('cli-install')
const block = 'content-editor-3'
const blockFile =
  'src/blocks/application/content-editor/content-editor-3/index.ts'

test('help lists every block and says where ui and patterns come from', () => {
  const result = spawnSync(
    process.execPath,
    [join(import.meta.dir, 'cli.ts'), '--help'],
    { encoding: 'utf8' },
  )
  expect(result.status).toBe(0)
  expect(result.stdout).toContain(`Blocks: ${blockNames.join(' ')}\n`)
  expect(result.stdout).toContain('the blocks import them from @tc96/ui/web')
  expect(result.stdout).not.toContain('Patterns:')
})

const stylesheet = ':root {\n  --destructive-foreground: red;\n}\n'

// A consumer of the package model: ui and patterns come from a stub of
// @tc96/ui in node_modules, helpers and blocks are local folders.
async function consumer({ declareUi = true } = {}) {
  const root = await mkdtemp(join(tmpdir(), 'tc96-cli-'))
  const ui = join(root, 'node_modules/@tc96/ui')
  await mkdir(ui, { recursive: true })
  await writeFile(
    join(ui, 'package.json'),
    JSON.stringify({
      name: '@tc96/ui',
      version: '0.1.0',
      exports: { './web': { types: './web.d.ts', default: './web.js' } },
    }),
  )
  await writeFile(
    join(ui, 'web.d.ts'),
    'export declare function Button(props: { variant: "outline" }): unknown\nexport declare function Checklist(): unknown\n',
  )
  await writeFile(join(ui, 'web.js'), '')
  await writeFile(
    join(root, 'package.json'),
    JSON.stringify({
      name: 'consumer',
      dependencies: declareUi ? { '@tc96/ui': '0.1.0' } : {},
    }),
  )
  await mkdir(join(root, 'src'), { recursive: true })
  await writeFile(join(root, 'src/styles.css'), stylesheet)
  await writeFile(
    join(root, 'components.json'),
    JSON.stringify({
      tailwind: { css: 'src/styles.css' },
      aliases: {
        ui: '@tc96/ui/web',
        patterns: '@tc96/ui/web',
        utils: '@consumer/utils',
        helpers: '@consumer/helpers',
        blocks: '@consumer/blocks',
      },
    }),
  )
  await writeFile(
    join(root, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        module: 'ESNext',
        moduleResolution: 'Bundler',
        strict: true,
        paths: {
          '@consumer/utils/*': ['./src/utils/*'],
          '@consumer/helpers/*': ['./src/helpers/*'],
          '@consumer/blocks/*': ['./src/blocks/*'],
        },
      },
    }),
  )
  return root
}

function add(root: string, registry: string, ...args: string[]) {
  return spawnSync(
    process.execPath,
    [
      join(import.meta.dir, 'cli.ts'),
      'add',
      ...args,
      '--cwd',
      root,
      '--registry-dir',
      registry,
    ],
    { encoding: 'utf8' },
  )
}

const install = (root: string, ...flags: string[]) =>
  add(root, installRegistryDirectory, block, ...flags)

async function withConsumer(
  run: (root: string) => Promise<void>,
  options?: { declareUi?: boolean },
) {
  const root = await consumer(options)
  try {
    await run(root)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}

test.each([
  ['checklist', 'pattern', 'Checklist', '@tc96/ui/web/patterns/checklist'],
  ['button', 'ui component', 'Button', '@tc96/ui/web/primitives/button'],
  ['view', 'pattern', 'Collection', '@tc96/ui/web/patterns/collection'],
])(
  'refuses %s, which @tc96/ui publishes, and names the import',
  async (name, kind, example, subpath) =>
    withConsumer(async (root) => {
      const result = add(root, installRegistryDirectory, block, name)
      expect(result.status).toBe(1)
      expect(result.stderr).toContain(
        `${name} is a ${kind} published in @tc96/ui; tc96 add installs only blocks and themes.\nAdd the package: bun add @tc96/ui\nThen import it: import { ${example} } from '@tc96/ui/web' (or from '${subpath}').`,
      )
      expect(existsSync(join(root, 'src/blocks'))).toBe(false)
    }),
)

test('refuses an unknown item', async () =>
  withConsumer(async (root) => {
    const result = add(root, installRegistryDirectory, 'nothing')
    expect(result.status).toBe(1)
    expect(result.stderr).toContain('Unknown block: nothing')
  }))

test('refuses a replaced item with its new names', async () =>
  withConsumer(async (root) => {
    const expected = 'tasks was replaced by tasks-1, tasks-2.'
    const result = add(root, installRegistryDirectory, 'tasks')
    expect(result.status).toBe(1)
    expect(result.stderr).toContain(expected)
    expect(prompt(root, installRegistryDirectory, 'tasks').stderr).toContain(
      expected,
    )
  }))

test('installs a block with its imports of ui and patterns rewritten to @tc96/ui/web, leaving the CSS and components.json alone', async () =>
  withConsumer(async (root) => {
    const components = await readFile(join(root, 'components.json'), 'utf8')
    const result = install(root)
    expect(result.stderr).not.toContain('Error')
    expect(result.status).toBe(0)
    expect(await readFile(join(root, blockFile), 'utf8')).toBe(
      'import { Button } from "@tc96/ui/web"\nimport { Checklist } from "@tc96/ui/web"\nimport { initials } from "@consumer/helpers/initials"\nexport const ContentEditor3 = [Button({ variant: "outline" }), Checklist(), initials("Ana Lima")]\n',
    )
    expect(existsSync(join(root, 'src/helpers/initials.ts'))).toBe(true)
    expect(existsSync(join(root, 'src/patterns'))).toBe(false)
    expect(result.stdout).toContain('Compatibility: compatible')
    expect(result.stdout).toContain(
      'Installed TypeScript compatibility: compatible.',
    )
    expect(result.stdout).toContain(
      'They import ui components and patterns from @tc96/ui/web.',
    )
    expect(await readFile(join(root, 'src/styles.css'), 'utf8')).toBe(
      stylesheet,
    )
    expect(await readFile(join(root, 'components.json'), 'utf8')).toBe(
      components,
    )
  }))

test('adds @tc96/ui to the dependencies when the consumer does not declare it', async () =>
  withConsumer(
    async (root) => {
      const result = install(root, '--dry-run')
      expect(result.status).toBe(0)
      expect(result.stdout).toContain(`create: ${blockFile}`)
      expect(result.stdout).toContain(
        'Dependencies to install: npm install @tc96/ui',
      )
      expect(existsSync(join(root, 'src/blocks'))).toBe(false)
    },
    { declareUi: false },
  ))

test('leaves @tc96/ui alone when the workspace provides it', async () =>
  withConsumer(async (root) => {
    await writeFile(
      join(root, 'package.json'),
      JSON.stringify({
        name: 'consumer',
        dependencies: { '@tc96/ui': 'workspace:*' },
      }),
    )
    const result = install(root, '--dry-run')
    expect(result.status).toBe(0)
    expect(result.stdout).toContain(
      'Every npm dependency is already installed.',
    )
  }))

test.each([[[]], [['--dry-run']]])(
  'stops before installing when the block does not type-check against @tc96/ui (%p)',
  async (flags) =>
    withConsumer(async (root) => {
      const result = add(root, fixture('cli-incompatible'), block, ...flags)
      expect(result.status).toBe(1)
      expect(result.stdout).toContain('Compatibility: incompatible')
      expect(result.stderr).toContain('--force')
      expect(existsSync(join(root, 'src/blocks'))).toBe(false)
    }),
)

test('--force goes past an incompatible check', async () =>
  withConsumer(async (root) => {
    const result = add(
      root,
      fixture('cli-incompatible'),
      block,
      '--dry-run',
      '--force',
    )
    expect(result.stdout).toContain('Compatibility: incompatible')
    expect(result.stderr).toContain('installing anyway')
    expect(result.stderr).not.toContain('nothing was installed')
  }))

test('a dry run lists pending dependencies once instead of one error per import', async () =>
  withConsumer(async (root) => {
    const result = add(root, fixture('cli-pending'), block, '--dry-run')
    expect(result.stdout).toContain('Compatibility: inconclusive')
    expect(result.stdout).toContain('1 dependencies are not installed yet')
    expect(result.stdout).toContain('absent-package')
    expect(result.stdout).not.toContain('TS2882')
  }))

test('preserves an existing file that differs with --yes', async () =>
  withConsumer(async (root) => {
    const file = join(root, blockFile)
    expect(install(root).status).toBe(0)
    await writeFile(file, 'export const ContentEditor3 = 1\n')
    const result = install(root, '--yes')
    expect(result.status).toBe(0)
    expect(result.stdout).toContain(
      `Preserved 1 existing files that differ from the registry:\n  ${blockFile}`,
    )
    expect(await readFile(file, 'utf8')).toBe(
      'export const ContentEditor3 = 1\n',
    )
  }))

test('stops without a terminal when an existing file differs', async () =>
  withConsumer(async (root) => {
    const file = join(root, blockFile)
    expect(install(root).status).toBe(0)
    await writeFile(file, 'export const ContentEditor3 = 1\n')
    const result = install(root)
    expect(result.status).not.toBe(0)
    expect(result.stderr).toContain(
      `1 existing files differ from the registry and there is no terminal to ask:\n  ${blockFile}`,
    )
  }))

test('--overwrite replaces an existing file that differs', async () =>
  withConsumer(async (root) => {
    const file = join(root, blockFile)
    expect(install(root).status).toBe(0)
    const original = await readFile(file, 'utf8')
    await writeFile(file, 'export const ContentEditor3 = 1\n')
    expect(install(root, '--overwrite').status).toBe(0)
    expect(await readFile(file, 'utf8')).toBe(original)
    expect(install(root, '--overwrite', '--yes').status).not.toBe(0)
  }))

test('a dry run with --diff and --view lists the plan and the changes without writing', async () =>
  withConsumer(async (root) => {
    const file = join(root, blockFile)
    await mkdir(join(file, '..'), { recursive: true })
    await writeFile(file, 'export const ContentEditor3 = 1\n')
    const result = install(root, '--dry-run', '--diff', '--view')
    expect(result.status).toBe(0)
    expect(result.stdout).toContain('create: src/helpers/initials.ts')
    expect(result.stdout).toContain(
      `exists and differs, preserved unless you approve: ${blockFile}`,
    )
    expect(result.stdout).toContain('-export const ContentEditor3 = 1')
    expect(result.stdout).toContain('+import { Button } from "@tc96/ui/web"')
    expect(result.stdout).toContain('--- src/helpers/initials.ts')
    expect(existsSync(join(root, 'src/helpers/initials.ts'))).toBe(false)
  }))

async function legacyBlocksConsumer(aliases: Record<string, string>) {
  const root = await consumer()
  await writeFile(
    join(root, 'components.json'),
    JSON.stringify({
      tailwind: { css: 'src/styles.css' },
      aliases: { ui: '@consumer/ui', utils: '@consumer/utils', ...aliases },
    }),
  )
  return root
}

async function setPaths(root: string, paths: Record<string, string>) {
  const tsconfig = JSON.parse(
    await readFile(join(root, 'tsconfig.json'), 'utf8'),
  )
  tsconfig.compilerOptions.paths = Object.fromEntries(
    Object.entries(paths).map(([alias, directory]) => [
      `${alias}/*`,
      [`./${directory}/*`],
    ]),
  )
  await writeFile(join(root, 'tsconfig.json'), JSON.stringify(tsconfig))
}

test('a block needs a blocks path and suggests one', async () => {
  const root = await legacyBlocksConsumer({})
  try {
    await setPaths(root, { '@consumer/helpers': 'src/helpers' })
    const result = install(root)
    expect(result.status).not.toBe(0)
    expect(result.stderr).toContain(
      '"@consumer/blocks/*": ["./packages/blocks/src/*"]',
    )
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('installs a block under aliases.templates with a deprecation warning', async () => {
  const root = await legacyBlocksConsumer({ templates: '@consumer/shells' })
  try {
    await setPaths(root, {
      '@consumer/helpers': 'src/helpers',
      '@consumer/shells': 'src/shells',
    })
    const result = install(root)
    expect(result.status).toBe(0)
    expect(result.stderr).toContain(
      'components.json aliases.templates is deprecated; rename it to aliases.blocks.',
    )
    expect(
      existsSync(
        join(
          root,
          'src/shells/application/content-editor/content-editor-3/index.ts',
        ),
      ),
    ).toBe(true)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('writes a block to the templates path of a tsconfig that was not renamed', async () => {
  const root = await legacyBlocksConsumer({})
  try {
    await setPaths(root, {
      '@consumer/helpers': 'src/helpers',
      '@consumer/templates': 'src/templates',
    })
    const result = install(root)
    expect(result.status).toBe(0)
    expect(result.stderr).toContain(
      'tsconfig.json paths has "@consumer/templates/*" but no "@consumer/blocks/*"',
    )
    expect(
      existsSync(
        join(
          root,
          'src/templates/application/content-editor/content-editor-3/index.ts',
        ),
      ),
    ).toBe(true)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

const promptSource: PromptSource = {
  item: 'login-6',
  kind: 'block',
  name: 'Login6',
  goal: 'Sign-in page in two panes.',
  folder: 'auth/login/login-6',
  root: {
    id: 'Login6',
    from: '@tc96/ui/blocks/auth/login/login-6',
  },
  parts: [],
  edges: [],
  rows: [
    {
      name: 'onSubmit',
      type: '(values: Login1Values) => void',
      description: 'Called with the form values.',
      required: true,
    },
  ],
  rendersPage: true,
  sharedParts: [],
  uiParts: [],
  hasShared: true,
  siblings: [],
  code: "import { Login6 } from '@tc96/ui/blocks/auth/login/login-6'\n\nexport default function Page() {\n  return <Login6 onSubmit={() => undefined} />\n}\n",
  fixtures: [],
  fixturePackages: [],
}

async function promptRegistry(prompt?: PromptSource) {
  const directory = await mkdtemp(join(tmpdir(), 'tc96-prompt-registry-'))
  await writeFile(
    join(directory, 'login-6.json'),
    JSON.stringify({
      name: 'login-6',
      type: 'registry:block',
      files: [],
      dependencies: [],
      ...(prompt ? { prompt } : {}),
    }),
  )
  return directory
}

function prompt(root: string, directory: string, ...items: string[]) {
  return spawnSync(
    process.execPath,
    [
      join(import.meta.dir, 'cli.ts'),
      'add',
      ...items,
      '--prompt',
      '--cwd',
      root,
      '--registry-dir',
      directory,
    ],
    { encoding: 'utf8' },
  )
}

test('--prompt prints a block prompt with the consumer aliases and writes nothing', async () => {
  const root = await consumer()
  const directory = await promptRegistry(promptSource)
  try {
    const result = prompt(root, directory, 'login-6')
    expect(result.status).toBe(0)
    expect(result.stdout).toStartWith('# Install and assemble Login6\n')
    expect(result.stdout).toContain(join(root, 'components.json'))
    expect(result.stdout).toMatch(/import \{ Login6 \} from '@consumer\//)
    expect(result.stdout).not.toContain('@tc96/ui/blocks')
    expect(result.stdout).not.toMatch(/\bstor(?:y|ies)\b|storybook/i)
    expect(existsSync(join(root, 'src/blocks'))).toBe(false)
  } finally {
    await rm(root, { recursive: true, force: true })
    await rm(directory, { recursive: true, force: true })
  }
})

test('--prompt refuses published items, unknown items, items without a prompt and write options', async () => {
  const root = await consumer()
  const directory = await promptRegistry()
  try {
    expect(
      prompt(root, installRegistryDirectory, 'checklist').stderr,
    ).toContain(
      'checklist is a pattern published in @tc96/ui; tc96 add installs only blocks and themes.',
    )
    expect(prompt(root, directory, 'nothing').stderr).toContain(
      'Unknown block: nothing',
    )
    expect(prompt(root, directory, 'login-6').stderr).toContain(
      'login-6 has no assembly prompt in this registry.',
    )
    expect(prompt(root, directory, 'login-6', '--dry-run').stderr).toContain(
      '--prompt cannot be combined with --dry-run',
    )
    expect(prompt(root, directory).stderr).toContain(
      'Choose at least one block.',
    )
  } finally {
    await rm(root, { recursive: true, force: true })
    await rm(directory, { recursive: true, force: true })
  }
})

async function authRegistry(root: string) {
  const registry = join(root, 'registry')
  await mkdir(registry)
  const shared = {
    path: 'blocks/auth/shared/index.ts',
    type: 'registry:file',
    content: 'export const Auth = 1\n',
  }
  for (const [group, name] of [
    ['forgot-password', 'Second1'],
    ['login', 'Login1'],
  ])
    await writeFile(
      join(registry, `${group}-1.json`),
      JSON.stringify({
        name: `${group}-1`,
        type: 'registry:block',
        dependencies: [],
        files: [
          {
            path: `blocks/auth/${group}/${group}-1/index.ts`,
            type: 'registry:file',
            content: `import { Auth } from '../../shared'\nexport const ${name} = Auth\n`,
          },
          shared,
        ],
      }),
    )
  return registry
}

const authIndex = 'src/blocks/auth/index.ts'

test(
  'the index of a category gains each block as it is installed',
  async () =>
    withConsumer(async (root) => {
      const registry = await authRegistry(root)
      const index = join(root, authIndex)
      const preview = add(root, registry, 'login-1', '--dry-run')
      expect(preview.stdout).toContain(`create: ${authIndex}`)
      expect(existsSync(index)).toBe(false)

      expect(add(root, registry, 'login-1').status).toBe(0)
      const first = await readFile(index, 'utf8')
      expect(first).toContain("export * from './login/login-1'")
      expect(first).toContain("export * from './shared'")
      expect(first).not.toContain('forgot-password')

      expect(add(root, registry, 'forgot-password-1').status).toBe(0)
      const second = await readFile(index, 'utf8')
      expect(second).toContain("export * from './login/login-1'")
      expect(second).toContain(
        "export * from './forgot-password/forgot-password-1'",
      )
    }),
  40_000,
)

test(
  'an index the consumer wrote is kept, and the CLI says what it needs',
  async () =>
    withConsumer(async (root) => {
      const registry = await authRegistry(root)
      const index = join(root, authIndex)
      await mkdir(join(index, '..'), { recursive: true })
      await writeFile(index, 'export const mine = 1\n')
      const result = add(root, registry, 'login-1')
      expect(result.status).toBe(0)
      expect(result.stderr).toContain(`Kept ${authIndex}`)
      expect(result.stderr).toContain("'./login/login-1'")
      expect(await readFile(index, 'utf8')).toBe('export const mine = 1\n')
    }),
  40_000,
)

test('a kind of record has one index for the blocks of every subject', async () =>
  withConsumer(async (root) => {
    const plan = (block: string) => {
      const [group = ''] = /^.+(?=-\d+$)/.exec(block) ?? []
      const path = `src/blocks/records/${group}/${block}/index.ts`
      return planBlockIndexes(root, 'src/blocks', {
        name: block,
        type: 'registry:block',
        dependencies: [],
        files: [
          { path, target: `~/${path}`, type: 'registry:file', content: '' },
        ],
      })
    }
    const dialogs = await plan('record-dialog-finance-8')
    expect(dialogs).toHaveLength(1)
    expect(dialogs[0]?.path).toBe(
      join(root, 'src/blocks/records/record-dialog/index.ts'),
    )
    expect(dialogs[0]?.content).toContain(
      "export * from '../record-dialog-finance/record-dialog-finance-8'",
    )
    const previews = await plan('record-preview-1')
    expect(previews[0]?.content).toContain("export * from './record-preview-1'")
  }))

test('the repository has only the listed indexes, each with every block', async () => {
  const blocks = join(import.meta.dir, '../../blocks/src')
  const sources: ReadonlySet<string> = new Set(Object.values(blockSources))
  const indexes = ['*/index.ts', '*/*/index.ts']
    .flatMap((pattern) => [...new Bun.Glob(pattern).scanSync(blocks)])
    .filter((path) => !path.includes('/shared/') && !sources.has(dirname(path)))
    .sort()
  expect(indexes).toEqual(blockIndexes.map((index) => `${index}/index.ts`))
  for (const index of blockIndexes)
    expect(await readFile(join(blocks, index, 'index.ts'), 'utf8')).toBe(
      indexExports(index, indexModules(blocks, index)),
    )
})
