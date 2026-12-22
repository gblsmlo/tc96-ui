import { afterEach, beforeEach, expect, test } from 'bun:test'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import {
  type BlockRule,
  checkBlocks,
  formatReport,
  prefixedGroups,
  readExceptions,
} from './check-blocks'

let root: string

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'tc96-blocks-'))
})

afterEach(() => rm(root, { recursive: true, force: true }))

const notes = 'data/notes/notes-1'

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
  'stories/notes.stories.tsx': story('Blocks/Data/Notes', 'Notes1'),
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

test('a block with a prefix passes in the folder of its entity', async () => {
  const path = 'application/record-dialog/notes/record-dialog-notes-1'
  const report = await check(
    {
      [`blocks/${path}/index.ts`]: "export * from './record-dialog-notes-1'\n",
      [`blocks/${path}/record-dialog-notes-1.tsx`]:
        'export type RecordDialogNotes1Props = object\nexport const RecordDialogNotes1 = () => null\n',
      [`blocks/${path}/composition.graph.json`]: graph(
        path,
        'RecordDialogNotes1',
        'blocks-application-record-dialog-notes--default',
      ),
      'stories/dialog.stories.tsx': story(
        'Blocks/Application/Record Dialog/Notes',
        'RecordDialogNotes1',
      ),
    },
    { 'record-dialog-notes-1': path },
  )
  expect(report.failures).toEqual([])
})

test('a block without a number fails', async () => {
  const report = await check({}, { notes })
  expect(rulesOf(report)).toContain('number')
})

test('a name in a prefixed group without the prefix fails', async () => {
  const report = await check(
    {},
    { 'notes-1': 'application/settings/notes/notes-1' },
  )
  expect(rulesOf(report)).toContain('prefix')
})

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
  [
    'story',
    { 'stories/notes.stories.tsx': story('Blocks/Data/Notes', 'Table') },
  ],
  [
    'entity',
    {
      'stories/notes.stories.tsx': story('Blocks/Data/Note', 'Notes1'),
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
      'stories/notes.stories.tsx': story('Blocks/Data/Notes/Notes1', 'Notes1'),
      [`blocks/${notes}/composition.graph.json`]: graph(
        notes,
        'Notes1',
        'blocks-data-notes-notes1--default',
      ),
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
        "import '@tc96/blocks/application/shared/cells'",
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

test('shared folders of the entity and of the group are allowed', async () => {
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

const entry = (values: object) =>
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
  const report = await check(
    {},
    { 'notes-1': 'application/settings/notes/notes-1' },
  )
  const { text } = formatReport(
    report,
    readExceptions(entry({ rule: 'prefix' })),
  )
  expect(text).not.toContain('(prefix)')
  expect(text).toContain('(component)')
})

test('an exception whose rule passes must leave the list', async () => {
  const { ok, text } = formatReport(await check({}), readExceptions(entry({})))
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
  expect(readExceptions(entry(values)).problems).toHaveLength(1)
})

test('docs/BLOCKS.md registers the prefixes the check uses', async () => {
  const map = await readFile('docs/BLOCKS.md', 'utf8')
  const registered = [...map.matchAll(/^\| [^|]+ \| `([A-Z]\w+)` \|/gm)].map(
    ([, prefix = '']) =>
      prefix.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
  )
  expect(registered.sort()).toEqual([...prefixedGroups].sort())
})
