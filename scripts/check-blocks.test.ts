import { afterEach, beforeEach, expect, test } from 'bun:test'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import {
  blockCategories,
  type BlockRule,
  checkBlocks,
  formatReport,
  readExceptions,
} from './check-blocks'

let root: string

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'tc96-blocks-'))
})

afterEach(() => rm(root, { recursive: true, force: true }))

const notes = 'data/notes/notes-1'
const notesStory = 'stories/data/notes/notes.stories.tsx'

const story = (title: string, name: string) =>
  `const meta = { title: '${title}' }\nexport default meta\nexport const Default = { name: '${name}' }\n`

const graph = (path: string, component: string, reference: string) =>
  JSON.stringify({
    block: path,
    nodes: [{ id: component, from: `@tc96/blocks/${path}` }],
    reference,
  })

const conforming: Record<string, string> = {
  [`blocks/${notes}/index.ts`]:
    "export { Notes1, type Notes1Props } from './notes-1'\nexport { notes1Definition } from './notes-1-definition'\n",
  [`blocks/${notes}/notes-1.tsx`]:
    'export interface Notes1Props { records: string[] }\nexport function Notes1(_: Notes1Props) { return null }\n',
  [`blocks/${notes}/notes-1-definition.ts`]:
    'export const notes1Definition = {}\n',
  [`blocks/${notes}/composition.graph.json`]: graph(
    notes,
    'Notes1',
    'blocks-data-notes--default',
  ),
  [notesStory]: story('Blocks/Data/Notes', 'Notes1'),
}

async function check(
  files: Record<string, string>,
  sources: Record<string, string> = { 'notes-1': notes },
) {
  for (const [name, text] of Object.entries({ ...conforming, ...files })) {
    const file = join(root, name)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, text)
  }
  return checkBlocks({
    blocksRoot: join(root, 'blocks'),
    sources,
    storiesRoot: join(root, 'stories'),
  })
}

const rulesOf = (report: Awaited<ReturnType<typeof check>>) =>
  [...new Set(report.failures.map(({ rule }) => rule))].sort()

test('a block that follows the foundation passes', async () => {
  expect((await check({})).failures).toEqual([])
})

test.each<[string, string, string, BlockRule[]]>([
  ['dashboards', 'notes-dashboard', 'Dashboards/Notes', []],
  ['dashboards', 'notes-dashboard', 'Dashboards/Notes Dashboard', ['group']],
  ['summary', 'notes-summary', 'Summary/Notes', []],
  ['summary', 'notes-summary', 'Summary/Notes Summary', ['group']],
  ['records', 'record-summary', 'Records/Record Summary', []],
  ['widgets', 'notes-widget', 'Widgets/Notes', []],
  ['widgets', 'notes-widget', 'Widgets/Notes Widget', ['group']],
  ['emails', 'notes-email', 'Emails/Notes', []],
  ['emails', 'notes-email', 'Emails/Notes Email', ['group']],
  ['settings', 'settings-notes', 'Settings/Notes', []],
  ['settings', 'settings-notes', 'Settings/Settings Notes', ['group']],
])(
  'a %s block sits on the page of its group: %s on %s',
  async (category, group, page, rules) => {
    const item = `${group}-1`
    const path = `${category}/${group}/${item}`
    const component = item
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('')
    const report = await check(
      {
        [`blocks/${path}/index.ts`]: `export * from './${item}'\n`,
        [`blocks/${path}/${item}.tsx`]: `export type ${component}Props = object\nexport const ${component} = () => null\n`,
        [`blocks/${path}/composition.graph.json`]: graph(
          path,
          component,
          `blocks-${page.toLowerCase().replaceAll(/[ /]/g, '-')}--default`,
        ),
        [`stories/${category}/${group}/${group}.stories.tsx`]: story(
          `Blocks/${page}`,
          component,
        ),
      },
      { [item]: path },
    )
    expect(rulesOf(report)).toEqual(rules)
  },
)

test.each<[string, string, string, string, BlockRule[]]>([
  ['record-single-task', 'single-task', 'Data/Tasks', 'SingleTask1', []],
  [
    'record-single-task',
    'single-task',
    'Data/Tasks',
    'RecordSingleTask1',
    ['story'],
  ],
  [
    'record-single-task',
    'single-task',
    'Data/People',
    'SingleTask1',
    ['group'],
  ],
  [
    'record-dialog-people',
    'record-dialog-people',
    'Data/People',
    'RecordDialogPeople1',
    [],
  ],
  [
    'record-dialog-people',
    'record-dialog-people',
    'Records/People',
    'RecordDialogPeople1',
    ['category'],
  ],
])(
  'the story of %s is in %s, on %s as %s',
  async (group, folder, page, name, rules) => {
    const item = `${group}-1`
    const path = `records/${group}/${item}`
    const component = item
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('')
    const report = await check(
      {
        [`blocks/${path}/index.ts`]: `export * from './${item}'\n`,
        [`blocks/${path}/${item}.tsx`]: `export type ${component}Props = object\nexport const ${component} = () => null\n`,
        [`blocks/${path}/composition.graph.json`]: graph(
          path,
          component,
          `blocks-${page.toLowerCase().replaceAll(/[ /]/g, '-')}--default`,
        ),
        [`stories/data/${folder}/${folder}.stories.tsx`]: story(
          `Blocks/${page}`,
          name,
        ),
      },
      { [item]: path },
    )
    expect(rulesOf(report)).toEqual(rules)
  },
)

test('a block without a number fails', async () => {
  const report = await check({}, { notes })
  expect(rulesOf(report)).toContain('number')
})

test.each([
  ['a level more', 'data/notes/personal/notes-1'],
  ['another group', 'data/people/notes-1'],
])('a folder with %s fails', async (_, path) => {
  expect(rulesOf(await check({}, { 'notes-1': path }))).toContain('folder')
})

test('a category the list does not have fails', async () => {
  const path = 'people/notes/notes-1'
  const report = await check(
    {
      [`blocks/${path}/composition.graph.json`]: graph(
        path,
        'Notes1',
        'blocks-people-notes--default',
      ),
      'stories/people/notes/notes.stories.tsx': story(
        'Blocks/People/Notes',
        'Notes1',
      ),
    },
    { 'notes-1': path },
  )
  expect(rulesOf(report)).toContain('category')
})

test.each([
  'board',
  'card',
  'grid',
  'list',
  'table',
  'timeline',
  'stats',
  'summary',
])('a group named after the layout %s fails', async (group) => {
  const report = await check({}, { [`${group}-1`]: `data/${group}/${group}-1` })
  expect(rulesOf(report)).toContain('layout')
})

test.each(['empty', 'empty-state', 'error', 'loading', 'skeleton'])(
  'a group named after the state %s fails',
  async (group) => {
    const report = await check(
      {},
      { [`${group}-1`]: `data/${group}/${group}-1` },
    )
    expect(rulesOf(report)).toContain('state')
  },
)

const broken: [BlockRule, Record<string, string>][] = [
  [
    'component',
    { [`blocks/${notes}/index.ts`]: "export type { Notes1Props } from './x'" },
  ],
  ['props', { [`blocks/${notes}/index.ts`]: "export { Notes1 } from './x'" }],
  [
    'definition',
    {
      [`blocks/${notes}/index.ts`]:
        "export { Notes1, type Notes1Props, notesDefinition } from './x'",
    },
  ],
  [
    'definition',
    {
      [`blocks/${notes}/index.ts`]:
        "export { Notes1, type Notes1Props, noteDialogSchema } from './x'",
    },
  ],
  ['story', { [notesStory]: story('Blocks/Data/Notes', 'Table') }],
  [
    'group',
    {
      [notesStory]: story('Blocks/Data/Note', 'Notes1'),
      [`blocks/${notes}/composition.graph.json`]: graph(
        notes,
        'Notes1',
        'blocks-data-note--default',
      ),
    },
  ],
  [
    'page',
    {
      [notesStory]: story('Blocks/Data/Notes/Notes1', 'Notes1'),
      [`blocks/${notes}/composition.graph.json`]: graph(
        notes,
        'Notes1',
        'blocks-data-notes-notes1--default',
      ),
    },
  ],
  [
    'category',
    {
      [notesStory]: story('Blocks/Records/Notes', 'Notes1'),
      [`blocks/${notes}/composition.graph.json`]: graph(
        notes,
        'Notes1',
        'blocks-records-notes--default',
      ),
    },
  ],
  [
    'story-file',
    {
      [notesStory]: '',
      'stories/data/notes.stories.tsx': story('Blocks/Data/Notes', 'Notes1'),
    },
  ],
  [
    'graph',
    {
      [`blocks/${notes}/composition.graph.json`]: graph(
        notes,
        'Notes',
        'blocks-data-notes--default',
      ),
    },
  ],
  [
    'use-case-prop',
    {
      [`blocks/${notes}/types.ts`]:
        "export type NotesProps<K> = { context: K } & { other: 'x' }",
    },
  ],
  [
    'shared',
    {
      [`blocks/${notes}/cells.ts`]:
        "import '@tc96/blocks/records/shared/cells'",
    },
  ],
]

test.each(broken)('%s: the rule fails alone', async (rule, files) => {
  expect(rulesOf(await check(files))).toEqual([rule])
})

test('the folder and the main file carry the name of the block', async () => {
  const report = await check({}, { 'notes-1': 'data/notes' })
  expect(rulesOf(report)).toEqual(
    expect.arrayContaining(['folder', 'main-file']),
  )
})

test('a block that imports another fails by either form of import', async () => {
  const other = 'data/notes/notes-2'
  const report = await check(
    {
      [`blocks/${notes}/a.ts`]: "import type { X } from '../notes-2/types'",
      [`blocks/${notes}/b.ts`]: `export * from '@tc96/blocks/${other}'`,
      [`blocks/${other}/types.ts`]: 'export type X = string',
    },
    { 'notes-1': notes, 'notes-2': other },
  )
  expect(
    report.failures.filter(({ rule }) => rule === 'block-import'),
  ).toHaveLength(2)
})

test('only an index may name its blocks, and no block imports an index', async () => {
  const text = `export * from './notes/notes-1'`
  const allowed = await check({
    'blocks/auth/index.ts': `export * from '@tc96/blocks/${notes}'`,
  })
  expect(allowed.failures).toEqual([])
  const refused = await check({ 'blocks/data/index.ts': text })
  expect(rulesOf(refused)).toEqual(['block-import'])
  const imported = await check({
    [`blocks/${notes}/a.ts`]: "import '@tc96/blocks/records/record-dialog'",
  })
  expect(rulesOf(imported)).toEqual(['block-import'])
})

test('shared folders of the group and of the category are allowed', async () => {
  const report = await check({
    [`blocks/${notes}/a.ts`]:
      "import '../shared/cells'\nimport '../../shared/people'",
  })
  expect(report.failures).toEqual([])
})

test.each([
  ['a navbar', "import '@tc96/patterns/navbar/composition/navbar/navbar'"],
  ['an app shell part', "import '@tc96/patterns/app-shell/core'"],
  ['a breadcrumb', "import '@tc96/primitives/breadcrumb'"],
  ['a navbar slot', 'export interface HeaderProps { navbar?: unknown }'],
])(
  'a block that reaches %s through its shared folder fails',
  async (_, text) => {
    const report = await check({
      [`blocks/${notes}/notes-1.tsx`]: `import '../shared/header'\n${conforming[`blocks/${notes}/notes-1.tsx`]}`,
      'blocks/data/notes/shared/header.ts': text,
    })
    expect(rulesOf(report)).toEqual(['frame'])
  },
)

const exception = (values: object) =>
  JSON.stringify([
    {
      rule: 'page',
      blocks: ['notes-1'],
      reason: 'why',
      closedBy: 'phase 5',
      ...values,
    },
  ])

test('an exception excuses its rule only', async () => {
  const report = await check({}, { 'notes-1': 'records/notes/notes-1' })
  const { text } = formatReport(
    report,
    readExceptions(exception({ rule: 'folder' })),
  )
  expect(text).not.toContain('(folder)')
  expect(text).toContain('(component)')
})

test('an exception whose rule passes must leave the list', async () => {
  const { ok, text } = formatReport(
    await check({}),
    readExceptions(exception({})),
  )
  expect(ok).toBe(false)
  expect(text).toContain('"page notes-1" passes now')
})

test.each([
  ['an unknown rule', { rule: 'toString' }],
  ['no blocks', { blocks: [] }],
  ['no reason', { reason: ' ' }],
  ['no phase or issue', { closedBy: 'later' }],
  ['a repeated block', { blocks: ['notes-1', 'notes-1'] }],
])('an exception with %s is rejected', (_, values) => {
  expect(readExceptions(exception(values)).problems).toHaveLength(1)
})

test('docs/BLOCKS.md lists the categories of the check', async () => {
  const map = await readFile('docs/BLOCKS.md', 'utf8')
  const rows = [...map.matchAll(/^\| ([^|]+) \| `([a-z-]+)` \|/gm)].map(
    ([, label = '', folder = '']) => [folder, label],
  )
  expect(Object.fromEntries(rows)).toEqual(blockCategories)
})
