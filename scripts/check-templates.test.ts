import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import type {
  PageGraph,
  TemplateGraph,
} from '../packages/registry/src/template-graph'
import { blockSources } from '../packages/registry/src/manifest'
import { checkTemplates, formatReport } from './check-templates'

let root: string

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'tc96-templates-'))
})

afterEach(() => rm(root, { force: true, recursive: true }))

const app = 'apps/shop-notes'

const templateGraph: TemplateGraph = {
  edges: [{ from: 'login', kind: 'navigates', on: 'onSubmit', to: 'notes' }],
  goal: 'Write notes.',
  pages: [
    {
      graph: 'src/pages/page-login/page.graph.json',
      name: 'login',
      route: '/login',
    },
    {
      frame: 'AppShell',
      graph: 'src/pages/page-notes/page.graph.json',
      name: 'notes',
      route: '/notes',
    },
  ],
  template: 'shop-notes',
}

const notesGraph: PageGraph = {
  edges: [
    { child: 'Notes1', kind: 'contains', parent: 'PageNotes' },
    { from: 'Notes1', kind: 'opens', on: 'onAction:create', to: 'NoteDialog1' },
    {
      from: 'Notes1',
      kind: 'alternative',
      to: 'Notes2',
      when: 'The notes have a cover.',
    },
  ],
  goal: 'Read and write notes.',
  nodes: [
    { from: '#page', id: 'PageNotes' },
    { from: '@tc96/blocks/data/notes/notes-1', id: 'Notes1' },
    { from: '@tc96/blocks/data/notes/notes-2', id: 'Notes2' },
    { from: '@tc96/blocks/dialog/note-dialog-1', id: 'NoteDialog1' },
  ],
  page: 'PageNotes',
}

const loginGraph: PageGraph = {
  edges: [],
  goal: 'Sign in.',
  nodes: [{ from: '#page', id: 'PageLogin' }],
  page: 'PageLogin',
}

const notesPage = [
  "import { NoteDialog1, type NoteDialog1Props } from '@tc96/blocks/dialog/note-dialog-1'",
  "import { Notes1 } from '@tc96/blocks/data/notes/notes-1'",
  "import { useNotes } from './use-notes.ts'",
  'export function PageNotes() { return null }',
].join('\n')

const conforming: Record<string, string> = {
  [`${app}/src/pages/page-login/page-login.tsx`]:
    'export function PageLogin() { return null }',
  [`${app}/src/pages/page-login/page.graph.json`]: JSON.stringify(loginGraph),
  [`${app}/src/pages/page-notes/page-notes.tsx`]: notesPage,
  [`${app}/src/pages/page-notes/page.graph.json`]: JSON.stringify(notesGraph),
  [`${app}/src/pages/page-notes/use-notes.ts`]:
    "import { notes1Definition } from '@tc96/blocks/data/notes/notes-1'\nexport const useNotes = () => notes1Definition",
  [`${app}/src/routes/_app.tsx`]:
    "import { AppFrame } from '../shell/app-frame.tsx'\nexport const Route = createFileRoute('/_app')({ component: AppFrame })",
  [`${app}/src/routes/_app/notes.tsx`]:
    "import { PageNotes } from '../../pages/page-notes/page-notes.tsx'\nexport const Route = createFileRoute('/_app/notes')({ component: PageNotes })",
  [`${app}/src/routes/login.tsx`]:
    "import { PageLogin } from '../pages/page-login/page-login.tsx'\nexport const Route = createFileRoute('/login')({ component: PageLogin })",
  [`${app}/src/shell/app-frame.tsx`]:
    "import { AppShell } from '@tc96/ui/web'\nexport const AppFrame = AppShell",
  [`${app}/template.graph.json`]: JSON.stringify(templateGraph),
  'apps/docs/src/main.tsx': '',
  'docs/TEMPLATES.md': '### Question\n'.repeat(8),
}

async function messages(files: Record<string, string> = {}) {
  for (const [name, text] of Object.entries({ ...conforming, ...files })) {
    const file = join(root, name)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, text)
  }
  const report = checkTemplates({
    root,
    sources: {
      'note-dialog-1': 'dialog/note-dialog-1',
      'notes-1': 'data/notes/notes-1',
      'notes-2': 'data/notes/notes-2',
    },
  })
  return report.failures.map(({ message }) => message)
}

const withNotes = (change: Partial<PageGraph>) => ({
  [`${app}/src/pages/page-notes/page.graph.json`]: JSON.stringify({
    ...notesGraph,
    ...change,
  }),
})

const withTemplate = (change: Partial<TemplateGraph>) => ({
  [`${app}/template.graph.json`]: JSON.stringify({
    ...templateGraph,
    ...change,
  }),
})

test('a template whose graphs follow its code passes', async () => {
  expect(await messages()).toEqual([])
})

describe('page graph', () => {
  test('refuses a block the page imports and the graph does not name', async () => {
    expect(
      await messages(
        withNotes({
          edges: notesGraph.edges.filter(({ kind }) => kind !== 'opens'),
          nodes: notesGraph.nodes.filter(({ id }) => id !== 'NoteDialog1'),
        }),
      ),
    ).toEqual(['the page imports NoteDialog1 and the graph does not name it'])
  })

  test('refuses a block the graph names and the page does not import', async () => {
    expect(
      await messages({
        [`${app}/src/pages/page-notes/page-notes.tsx`]:
          "import { Notes1 } from '@tc96/blocks/data/notes/notes-1'",
      }),
    ).toEqual([
      'the graph names NoteDialog1 from @tc96/blocks/dialog/note-dialog-1 and the page does not import it',
    ])
  })

  test('refuses a relation with an end that is not a node', async () => {
    expect(
      await messages(
        withNotes({
          edges: [
            ...notesGraph.edges,
            {
              from: 'Notes1',
              kind: 'opens',
              on: 'onAction:open',
              to: 'Ghost1',
            },
          ],
        }),
      ),
    ).toEqual(['a "opens" relation names Ghost1, which is not a node'])
  })

  test('refuses a node no relation leads to', async () => {
    expect(
      await messages(
        withNotes({
          edges: notesGraph.edges.filter(({ kind }) => kind !== 'alternative'),
        }),
      ),
    ).toEqual([
      'no relation leads to Notes2',
      'the graph names Notes2 from @tc96/blocks/data/notes/notes-2 and the page does not import it',
    ])
  })

  test('refuses an alternative that is not a block of the registry', async () => {
    expect(
      await messages(
        withNotes({
          nodes: notesGraph.nodes.map((node) =>
            node.id === 'Notes2'
              ? { from: '@tc96/blocks/data/notes/notes-9', id: 'Notes2' }
              : node,
          ),
        }),
      ),
    ).toEqual([
      '@tc96/blocks/data/notes/notes-9 is not a block of the registry',
    ])
  })
})

describe('template graph', () => {
  const [login, notes] = templateGraph.pages as [
    TemplateGraph['pages'][number],
    TemplateGraph['pages'][number],
  ]

  test('refuses a route that differs from the route file', async () => {
    expect(
      await messages(
        withTemplate({ pages: [login, { ...notes, route: '/note' }] }),
      ),
    ).toEqual(['the graph puts notes at /note, and the route is /notes'])
  })

  test('refuses a frame the route does not have, and a missing one', async () => {
    expect(
      await messages(
        withTemplate({
          pages: [
            { ...login, frame: 'AppShell' },
            { ...notes, frame: undefined },
          ],
        }),
      ),
    ).toEqual([
      'the graph gives login the frame AppShell, and its route has none',
      'the graph gives notes the frame none, and its route has AppShell',
    ])
  })

  test('refuses a page folder outside the graph, and a page with no folder', async () => {
    expect(
      await messages(
        withTemplate({ pages: [login, { ...notes, name: 'memos' }] }),
      ),
    ).toEqual([
      'src/pages/page-notes is not in the graph',
      'the graph names the page memos, which does not exist',
    ])
  })

  test('refuses a relation to a page that does not exist', async () => {
    expect(
      await messages(
        withTemplate({
          edges: [{ from: 'login', kind: 'navigates', on: 'x', to: 'home' }],
        }),
      ),
    ).toEqual(['a "navigates" relation names home, which is not a page'])
  })
})

describe('pages', () => {
  test('refuses a page that mounts AppShell', async () => {
    expect(
      await messages({
        [`${app}/src/pages/page-login/page-login.tsx`]:
          "import { AppShellMain } from '@tc96/ui/web'",
      }),
    ).toEqual(['a page mounts AppShell'])
  })

  test('refuses a page that imports another page', async () => {
    expect(
      await messages({
        [`${app}/src/pages/page-login/page-login.tsx`]:
          "import { useNotes } from '../page-notes/use-notes.ts'",
      }),
    ).toEqual(['a page imports another page, page-notes'])
  })
})

describe('Storybook', () => {
  test('refuses the templates folder', async () => {
    expect(
      await messages({ 'apps/storybook/src/templates/AGENTS.md': '' }),
    ).toEqual(['Storybook holds templates'])
  })

  test('refuses a story titled under Templates', async () => {
    expect(
      await messages({
        'apps/storybook/src/blocks/notes.stories.tsx':
          "export default { title: 'Templates/Notes' }",
      }),
    ).toEqual(['the story is titled Templates/Notes'])
  })
})

test('refuses a guide that leaves one of the eight questions out', async () => {
  expect(
    await messages({ 'docs/TEMPLATES.md': '### Question\n'.repeat(7) }),
  ).toEqual(['the guide answers 7 questions'])
})

test('the repository follows its own rules, and a failure says how to fix it', () => {
  expect(
    formatReport(checkTemplates({ root: '.', sources: blockSources })),
  ).toMatch(/^templates: ok/)
  expect(
    formatReport({
      failures: [{ doc: 'D', file: 'F', fix: 'X', message: 'M' }],
      pages: 1,
      templates: ['a'],
    }),
  ).toBe('templates: 1 failures\n\nF: M\n  doc: D\n  fix: X')
})
